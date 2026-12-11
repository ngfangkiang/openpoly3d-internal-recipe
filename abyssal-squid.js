// Asset: abyssal_squid | Pack: underwater | OpenPoly3D V1.0 Recipe
// Stylized vinyl-chibi reef & abyssal squid with diamond lateral fins, articulated mantle apex,
// oversized glossy eyes, chitin parrot beak, 8 tapered arms with suckers, and 2 skinned hunting tentacles.

export const meta = {
    id: 'abyssal_squid',
    name: 'Abyssal Reef Squid',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'bioluminescent_lure', 'tentacle_grab'],
    sceneTags: ['aquatic', 'squid', 'cephalopod', 'underwater', 'abyssal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coral_crimson', options: ['coral_crimson', 'abyssal_indigo', 'biolum_cyan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mantleLength: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.30, step: 0.15 },
        finSpan: { type: 'number', group: 'proportion', default: 0.52, min: 0.38, max: 0.68, step: 0.06 },
        hasCrownCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Coral Reef Squid', values: { colorway: 'coral_crimson', accentColor: '', mantleLength: 1.05, finSpan: 0.52, hasCrownCrest: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Baby Glass Squid', values: { colorway: 'biolum_cyan', accentColor: '', mantleLength: 0.85, finSpan: 0.38, hasCrownCrest: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Abyssal Krakenling', values: { colorway: 'abyssal_indigo', accentColor: '', mantleLength: 1.30, finSpan: 0.68, hasCrownCrest: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Midnight Biolum', values: { colorway: 'abyssal_indigo', accentColor: '#00E5FF', mantleLength: 1.10, finSpan: 0.54, hasCrownCrest: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arrow Dart Squid', values: { colorway: 'coral_crimson', accentColor: '#FF9E2C', mantleLength: 1.20, finSpan: 0.62, hasCrownCrest: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['abyssal_angler_fish', 'glowing_moon_jellyfish', 'coral_reef_arch', 'sunken_brass_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        createCreatureTorsoSpec, buildStylizedEye, buildCreatureFin, buildCreatureTail,
        makeTaperedTube, makeSkinnedTube, makeLatheProfile, makeCurvedPatch, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coral_crimson', 'abyssal_indigo', 'biolum_cyan'], 'coral_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mantleLength = clamp(options.mantleLength, 0.85, 1.30, 1.05);
    const finSpan = clamp(options.finSpan, 0.38, 0.68, 0.52);
    const hasCrownCrest = options.hasCrownCrest !== undefined ? Boolean(options.hasCrownCrest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, mantleLength, finSpan, hasCrownCrest, nightMode, scale: S });

    const PALETTES = {
        coral_crimson: { mantle: '#D44B4E', belly: '#F7DFC8', fin: '#E88B44', sucker: '#F2CBB6', glow: '#00E5FF', spot: '#9E2A32' },
        abyssal_indigo: { mantle: '#2E2A5C', belly: '#7C74A6', fin: '#524494', sucker: '#B8B2D8', glow: '#FF3B6B', spot: '#1C183D' },
        biolum_cyan: { mantle: '#1E6E7D', belly: '#B8E8EC', fin: '#32A8B8', sucker: '#D9F4F6', glow: '#FF9E2C', spot: '#114754' }
    };
    const pal = PALETTES[colorway] || PALETTES.coral_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: mantleLength * S,
        halfL: mantleLength * 0.5 * S,
        chestRx: 0.22 * S,
        chestRy: 0.21 * S,
        headLen: 0.30 * S,
        finSpan: finSpan * S,
        finChord: mantleLength * 0.44 * S,
        apexLen: 0.34 * S,
        armLen: 0.58 * S,
        tentacleLen: 0.88 * S,
        rEye: 0.072 * S,
        rSucker: 0.015 * S,
        rPhotophore: 0.019 * S,
        hasCrownCrest
    });

    const matMantle = makeMat('mat_squid_mantle', 'organic_skin', { color: pal.mantle, roughness: 0.42, metalness: 0.04, microKind: 'hide_wrinkle' });
    const matBelly = makeMat('mat_squid_belly', 'organic_skin', { color: pal.belly, roughness: 0.50, metalness: 0.02 });
    const matFin = makeMat('mat_squid_fin', 'secondary_trim', { color: pal.fin, roughness: 0.46, metalness: 0.04 });
    const matSucker = makeMat('mat_squid_sucker', 'cloth_accent', { color: pal.sucker, roughness: 0.78, metalness: 0.02 });
    const matBeak = makeMat('mat_squid_beak', 'stone_mineral', { color: '#2B2328', roughness: 0.34, metalness: 0.08, microKind: 'horn_bone' });
    const matBrass = makeMat('mat_squid_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_squid_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matDorsalDecal = makeCanvasDecal('mat_squid_dorsal_pattern', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.spot;
        for (let i = 0; i < 4; i++) {
            const cy = h * (0.20 + i * 0.20);
            const span = w * (0.34 - i * 0.045);
            ctx.beginPath();
            ctx.moveTo(w * 0.5, cy - h * 0.06);
            ctx.lineTo(w * 0.5 + span, cy + h * 0.05);
            ctx.lineTo(w * 0.5 + span * 0.65, cy + h * 0.09);
            ctx.lineTo(w * 0.5, cy + h * 0.01);
            ctx.lineTo(w * 0.5 - span * 0.65, cy + h * 0.09);
            ctx.lineTo(w * 0.5 - span, cy + h * 0.05);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = glowHex;
        const dots = [[0.5, 0.17, 0.042], [0.32, 0.38, 0.030], [0.68, 0.38, 0.030], [0.5, 0.56, 0.034], [0.38, 0.75, 0.024], [0.62, 0.75, 0.024]];
        for (const [ux, uy, ur] of dots) {
            ctx.beginPath();
            ctx.arc(w * ux, h * uy, w * ur, 0, Math.PI * 2);
            ctx.fill();
        }
    }, {
        size: 256, roughness: 0.36, metalness: 0.04, transparent: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coral_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_squid_mantle) matByName.mat_squid_mantle.color.set(p.mantle);
        if (matByName.mat_squid_belly) matByName.mat_squid_belly.color.set(p.belly);
        if (matByName.mat_squid_fin) matByName.mat_squid_fin.color.set(p.fin);
        if (matByName.mat_squid_sucker) matByName.mat_squid_sucker.color.set(p.sucker);
        if (matByName.mat_squid_glow) {
            matByName.mat_squid_glow.color.set(g);
            setDayEmissive(matByName.mat_squid_glow, g, 0.42);
            setNightEmissive(matByName.mat_squid_glow, g, 1.65);
        }
        if (matByName.mat_squid_dorsal_pattern) {
            setDayEmissive(matByName.mat_squid_dorsal_pattern, g, 0.15);
            setNightEmissive(matByName.mat_squid_dorsal_pattern, g, 0.85);
        }
    });

    // 1. Root & Torpedo Mantle (spans Z in [-L.halfL, +L.halfL], head at +Z, fins & apex toward -Z)
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, -0.14 * S], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-25, 25] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.82, 0.44, 0.015 * S, {
        dorsalRidge: 0.08, sternalKeel: 0.04, bellyFlat: 0.06
    });
    const mantleGeo = torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 });
    const mantleMesh = markNamedPart(makeMesh('squid_mantle', mantleGeo, matMantle));
    bodyPivot.add(mantleMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.72);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.56);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.24, L.len * 0.58, 0.010 * S, 1 / (sMid.rx * 1.04), 0, { oval: 0.86 });
    const bellyMesh = makeMesh('squid_belly_patch', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.005 * S, 0.02 * S);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    mountSurfaceDecal('squid_dorsal_pattern', mantleMesh, matDorsalDecal, [L.chestRx * 1.16, L.len * 0.48], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.04 * S], parent: bodyPivot
    });

    // Flared Mantle Collar Rim & Ventral Jet Siphon
    const collarPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const lipFwd = Math.cos(a) > 0 ? 0.022 * S * Math.cos(a) : 0;
        collarPts.push([Math.sin(a) * (sFront.rx * 0.96), sFront.cy + Math.cos(a) * (sFront.ry * 0.96), L.halfL - 0.07 * S + lipFwd]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.028 * S, 18, 8, { closed: true, profile: 'round' });
    bodyPivot.add(markNamedPart(makeMesh('squid_collar_rim', collarGeo, matFin)));
    collarGeo.dispose();

    const siphonGeo = makeTaperedTube(
        [[0, sFront.botY + 0.03 * S, L.halfL - 0.14 * S], [0, sFront.botY - 0.015 * S, L.halfL - 0.02 * S], [0, sFront.botY - 0.028 * S, L.halfL + 0.08 * S]],
        [0.050 * S, 0.042 * S, 0.028 * S], 10, 8
    );
    bodyPivot.add(markNamedPart(makeMesh('squid_siphon', siphonGeo, matBelly)));
    siphonGeo.dispose();

    // Bioluminescent Lateral Photophore Gems (3 per side, subtle organic stagger)
    for (const sgn of [-1, 1]) {
        const zFracList = sgn > 0 ? [0.40, 0.05, -0.28] : [0.36, 0.01, -0.32];
        zFracList.forEach((zf, idx) => {
            const pt = torsoSpec.evalSurfaceAt(L.halfL * zf, sgn * (74 * Math.PI / 180), 0.002 * S);
            const rGem = L.rPhotophore * (1.0 - idx * 0.14);
            const gemGeo = makeFaceted(new THREE.OctahedronGeometry(rGem, 0));
            const gem = makeMesh(`squid_photophore_${sgn > 0 ? 'l' : 'r'}_${idx + 1}`, gemGeo, matGlow, false);
            gem.position.set(pt[0], pt[1], pt[2]);
            gem.scale.set(0.65, 0.85, 1.35);
            bodyPivot.add(gem);
            gemGeo.dispose();
        });
    }

    // 2. Diamond Lateral Mantle Fins (fin_l_pivot on +X, fin_r_pivot on -X)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const finAnchor = torsoSpec.evalSurfaceAt(-L.halfL * 0.56, sgn * (90 * Math.PI / 180), -0.022 * S);
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, finAnchor, {
            role: 'mantle_fin', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-22, 22], z: [-32, 32] }
        }));
        buildCreatureFin(`squid_fin_${side}`, null, matFin, {
            scale: S, placement: `pectoral_${side}`,
            zStart: L.finChord * 0.52, zEnd: -L.finChord * 0.52,
            finSpan: L.finSpan, sweepBack: 0.16 * S, thickness: 0.022 * S, embed: 0.030 * S,
            rayCount: 4, rayMat: matMantle, parent: finPivot
        });
        const rimGeo = makeTaperedTube(
            [[0, 0, L.finChord * 0.42], [sgn * L.finSpan * 0.82, 0.004 * S, -0.04 * S], [sgn * 0.02 * S, 0, -L.finChord * 0.46]],
            [0.007 * S, 0.011 * S, 0.006 * S], 10, 6
        );
        finPivot.add(makeMesh(`squid_fin_glow_${side}`, rimGeo, matGlow, false));
        rimGeo.dispose();
    }

    // 3. Articulated Skinned Mantle Apex (tail_pivot -> tail_1..3_bone)
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matMantle, {
        scale: S, style: 'aquatic_propulsion', name: 'squid_mantle_apex',
        length: L.apexLen, rBase: sRear.rx * 0.78, rMid: 0.056 * S, rTip: 0.014 * S,
        boneCount: 3, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-22, 22], y: [-28, 28] } });
    }
    const apexTipGeo = makeLatheProfile([[0, 0], [0.024 * S, 0.01 * S], [0.014 * S, 0.055 * S], [0, 0.095 * S]], 10);
    const apexTip = makeMesh('squid_apex_spire', apexTipGeo, matFin);
    apexTip.rotation.x = -Math.PI * 0.5;
    apexTip.position.set(0, 0, 0.018 * S);
    tailRes.tipBone.add(apexTip);
    apexTipGeo.dispose();

    // 4. Optional Structure Knob: Dorsal Crown Crest + Asymmetric Sunken Brass Relic Band
    if (L.hasCrownCrest) {
        buildCreatureFin('squid_dorsal_crest', torsoSpec, matFin, {
            scale: S, placement: 'dorsal', zStart: L.halfL * 0.48, zEnd: -L.halfL * 0.42,
            finSpan: 0.14 * S, sweepBack: 0.14 * S, thickness: 0.016 * S, embed: 0.022 * S,
            rayCount: 4, rayMat: matGlow, parent: bodyPivot
        });
        for (let i = 0; i < 3; i++) {
            const zc = L.halfL * (0.34 - i * 0.28);
            const topPt = torsoSpec.evalSurfaceAt(zc, 0, 0.014 * S);
            const orbGeo = makeFaceted(new THREE.OctahedronGeometry((0.022 - i * 0.003) * S, 0));
            const orb = makeMesh(`squid_crest_orb_${i + 1}`, orbGeo, matGlow, false);
            orb.position.set(topPt[0], topPt[1] + 0.032 * S, topPt[2]);
            bodyPivot.add(orb);
            orbGeo.dispose();
        }
        // Asymmetric sunken brass relic ring tilted on the right mantle flank (-X)
        const bandPts = [];
        const sBand = torsoSpec.evalAtZ(L.halfL * 0.26);
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            const zTilt = Math.sin(a) * 0.042 * S;
            bandPts.push([Math.sin(a) * (sBand.rx + 0.008 * S), sBand.cy + Math.cos(a) * (sBand.ry + 0.008 * S), L.halfL * 0.26 + zTilt]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.016 * S, 18, 8, { closed: true, profile: 'd_trim' });
        bodyPivot.add(markNamedPart(makeMesh('squid_relic_band', bandGeo, matBrass)));
        bandGeo.dispose();

        const claspPt = torsoSpec.evalSurfaceAt(L.halfL * 0.26 - 0.036 * S, -(84 * Math.PI / 180), 0.016 * S);
        const claspGeo = makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0));
        const clasp = makeMesh('squid_relic_clasp', claspGeo, matBrass);
        clasp.position.set(claspPt[0], claspPt[1], claspPt[2]);
        bodyPivot.add(clasp);
        claspGeo.dispose();
    }

    // 5. Head, Expressive Oversized Glossy Eyes & Chitin Parrot Beak
    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, -0.006 * S, L.halfL - 0.05 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-30, 30], z: [-18, 18] }
    }));

    const headGeo = makeSmoothBlob(0.165 * S, { wSeg: 16, hSeg: 12, amp: 0.035, freq: 2.2, scaleX: 1.08, scaleY: 0.90, scaleZ: 1.18, seed: 42 });
    const headMesh = markNamedPart(makeMesh('squid_head', headGeo, matMantle));
    headMesh.position.set(0, 0.004 * S, 0.11 * S);
    headPivot.add(headMesh);
    headGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeRes = buildStylizedEye(`squid_eye_${side}`, {
            radius: L.rEye, irisColor: glowHex, scleraColor: '#0E1C28',
            pupilShape: 'horizontal', highlightStyle: 'anime_dual',
            depthScale: 0.72, showLash: false, showEyelid: true, eyelidColor: pal.mantle, skinMat: matMantle
        });
        eyeRes.group.position.set(sgn * 0.128 * S, 0.028 * S, 0.145 * S);
        eyeRes.group.rotation.set(-0.08, sgn * 0.62, 0);
        headPivot.add(eyeRes.group);

        const browGeo = makeTaperedTube(
            [[sgn * 0.075 * S, 0.092 * S, 0.08 * S], [sgn * 0.142 * S, 0.102 * S, 0.155 * S], [sgn * 0.125 * S, 0.068 * S, 0.225 * S]],
            [0.016 * S, 0.022 * S, 0.013 * S], 10, 6
        );
        headPivot.add(makeMesh(`squid_brow_${side}`, browGeo, matFin));
        browGeo.dispose();
    }

    // Buccal Ring & Hinged Chitin Parrot Beak (jaw_pivot)
    const buccalGeo = makeLatheProfile([[0, 0], [0.115 * S, 0.008 * S], [0.108 * S, 0.042 * S], [0.052 * S, 0.056 * S], [0, 0.048 * S]], 12);
    const buccalMesh = makeMesh('squid_buccal_ring', buccalGeo, matBelly);
    buccalMesh.rotation.x = Math.PI * 0.5;
    buccalMesh.position.set(0, -0.008 * S, 0.225 * S);
    headPivot.add(buccalMesh);
    buccalGeo.dispose();

    const upperBeakGeo = makeTaperedTube(
        [[0, 0.004 * S, 0.245 * S], [0, 0.002 * S, 0.295 * S], [0, -0.022 * S, 0.322 * S]],
        [0.028 * S, 0.018 * S, 0.004 * S], 8, 6
    );
    headPivot.add(makeMesh('squid_beak_upper', upperBeakGeo, matBeak));
    upperBeakGeo.dispose();

    const jawPivot = markNamedPart(mountPivotAtLocal('jaw_pivot', headPivot, [0, -0.024 * S, 0.252 * S], {
        role: 'jaw_open', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 32] }
    }));
    const lowerBeakGeo = makeTaperedTube(
        [[0, 0, -0.008 * S], [0, -0.006 * S, 0.036 * S], [0, 0.008 * S, 0.058 * S]],
        [0.024 * S, 0.015 * S, 0.004 * S], 8, 6
    );
    jawPivot.add(makeMesh('squid_beak_lower', lowerBeakGeo, matBeak));
    lowerBeakGeo.dispose();

    // 6. Eight Radial Sculpted Arms with Ventral Sucker Cups
    const armAnglesDeg = [24, -24, 68, -68, 114, -114, 156, -156];
    armAnglesDeg.forEach((deg, idx) => {
        const rad = (deg * Math.PI) / 180;
        const sx = Math.sin(rad);
        const cy = Math.cos(rad);
        const microYaw = (rand() - 0.5) * 0.06 * S;
        const microDrop = (rand() - 0.5) * 0.04 * S;
        const spread = (idx < 4 ? 0.19 : 0.22) * S;
        const lenK = idx % 2 === 0 ? 1.0 : 0.94;
        const armZ = L.armLen * lenK;

        const p0 = [sx * 0.088 * S, cy * 0.078 * S - 0.008 * S, 0.215 * S];
        const p1 = [sx * (0.145 * S) + microYaw * 0.5, cy * (0.125 * S) - 0.032 * S, 0.215 * S + armZ * 0.36];
        const p2 = [sx * (spread + 0.03 * S) + microYaw, cy * (spread * 0.85) - 0.085 * S + microDrop, 0.215 * S + armZ * 0.72];
        const p3 = [sx * (spread * 0.72) - microYaw * 0.6, cy * (spread * 0.52) - 0.135 * S + microDrop, 0.215 * S + armZ];

        const armGeo = makeTaperedTube([p0, p1, p2, p3], [0.034 * S, 0.026 * S, 0.016 * S, 0.007 * S], 10, 7);
        headPivot.add(makeMesh(`squid_arm_${idx + 1}`, armGeo, matMantle));
        armGeo.dispose();

        // Sculpted sucker beads embedded along inner curve of each arm
        const suckerPts = [
            [p0[0] * 0.45 + p1[0] * 0.55 - sx * 0.018 * S, p0[1] * 0.45 + p1[1] * 0.55 - cy * 0.014 * S, p0[2] * 0.45 + p1[2] * 0.55],
            [p1[0] * 0.45 + p2[0] * 0.55 - sx * 0.014 * S, p1[1] * 0.45 + p2[1] * 0.55 - cy * 0.012 * S, p1[2] * 0.45 + p2[2] * 0.55]
        ];
        suckerPts.forEach((sp, sIdx) => {
            const rCup = L.rSucker * (1.0 - sIdx * 0.22);
            const cupGeo = new THREE.SphereGeometry(rCup, 6, 5);
            const cup = makeMesh(`squid_sucker_${idx + 1}_${sIdx + 1}`, cupGeo, matSucker, false);
            cup.position.set(sp[0], sp[1], sp[2]);
            cup.scale.set(1.0, 0.72, 1.0);
            headPivot.add(cup);
            cupGeo.dispose();
        });
    });

    // 7. Two Long Skinned Hunting Tentacles with Flared Bioluminescent Clubs (asymmetric S-curves)
    const upZ = new THREE.Vector3(0, 0, 1);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const asymY = side === 'l' ? 0.035 * S : -0.025 * S;
        const pts = [
            [sgn * 0.072 * S, -0.048 * S, 0.205 * S],
            [sgn * 0.195 * S, -0.095 * S + asymY * 0.4, 0.205 * S + L.tentacleLen * 0.34],
            [sgn * 0.285 * S, -0.055 * S + asymY, 0.205 * S + L.tentacleLen * 0.70],
            [sgn * 0.215 * S, -0.010 * S + asymY * 1.2, 0.205 * S + L.tentacleLen]
        ];
        const tRig = makeSkinnedTube(`squid_tentacle_${side}`, pts, [0.025 * S, 0.018 * S, 0.013 * S, 0.011 * S], matMantle, {
            boneCount: 3, bonePrefix: `tentacle_${side}`, parent: headPivot, tubularSeg: 14, radialSeg: 7
        });
        markNamedPart(tRig.bones[0]);
        for (const b of tRig.bones) {
            registerJoint(b, { role: 'tentacle_sway', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-30, 30], y: [-35, 35] } });
        }

        const tanVec = new THREE.Vector3(tRig.tipTangent[0], tRig.tipTangent[1], tRig.tipTangent[2]).normalize();
        const clubQuat = new THREE.Quaternion().setFromUnitVectors(upZ, tanVec);
        const clubGeo = makeSmoothBlob(0.038 * S, { wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 1.05, scaleY: 0.56, scaleZ: 2.35, seed: side === 'l' ? 11 : 23 });
        const clubMesh = markNamedPart(makeMesh(`squid_club_${side}`, clubGeo, matFin));
        clubMesh.position.set(tanVec.x * 0.045 * S, tanVec.y * 0.045 * S, tanVec.z * 0.045 * S);
        clubMesh.quaternion.copy(clubQuat);
        tRig.tipBone.add(clubMesh);
        clubGeo.dispose();

        const padGeo = makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0));
        const padMesh = makeMesh(`squid_club_glow_${side}`, padGeo, matGlow, false);
        padMesh.position.set(0, -0.012 * S, 0.010 * S);
        padMesh.scale.set(0.85, 0.45, 1.95);
        clubMesh.add(padMesh);
        padGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('head_top', headPivot, [0, 0.145 * S, 0.11 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0.006 * S, 0.062 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(mantleMesh, { name: 'col_squid_mantle', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider(headMesh, { name: 'col_squid_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            tailLength: Number(L.apexLen.toFixed(4)),
            tentacleLength: Number(L.tentacleLen.toFixed(4))
        }
    });
}