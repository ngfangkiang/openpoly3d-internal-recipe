// Asset: owl | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 2C Avian Flyer (Vinyl Chibi) | Rig: aquatic_flyer (3-Stage Z-Fold Wings + Skinned Neck)
// Features: Heart-Shaped Facial Discs, Optional Horned Ear Tufts / Scholar Courier Satchel, Fanned Rectrices

export const meta = {
    id: 'owl',
    name: 'Forest Owl',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'nocturnal_scout', 'messenger_bird'],
    sceneTags: ['owl', 'bird', 'avian', 'flyer', 'forest', 'nocturnal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tawny_woodland', options: ['tawny_woodland', 'snowy_arctic', 'barn_cream', 'midnight_arcane'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 1.65, min: 1.30, max: 2.05, step: 0.05 },
        wingFold: { type: 'number', group: 'proportion', default: 0.12, min: 0.0, max: 0.78, step: 0.06 },
        crestStyle: { type: 'select', group: 'structure', default: 'horned_tufts', options: ['horned_tufts', 'smooth_barn', 'scholar_satchel'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Great Horned Owl', values: { colorway: 'tawny_woodland', accentColor: '', wingSpan: 1.65, wingFold: 0.12, crestStyle: 'horned_tufts', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tucked Barn Owlet', values: { colorway: 'barn_cream', accentColor: '', wingSpan: 1.30, wingFold: 0.66, crestStyle: 'smooth_barn', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Arctic Courier Owl', values: { colorway: 'snowy_arctic', accentColor: '', wingSpan: 2.05, wingFold: 0.04, crestStyle: 'scholar_satchel', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Nocturnal Sentinel', values: { colorway: 'midnight_arcane', accentColor: '#FF9E2C', wingSpan: 1.70, wingFold: 0.18, crestStyle: 'horned_tufts', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Woodland Post Owl', values: { colorway: 'tawny_woodland', accentColor: '#D4A24C', wingSpan: 1.55, wingFold: 0.42, crestStyle: 'scholar_satchel', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['forest_fox', 'woodland_stag', 'ancient_oak_perch', 'courier_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeFeatherGeo,
        createCreatureTorsoSpec, buildCreatureNeck, makeCreatureHeadLoft, evalCreatureHeadPoint,
        buildCreatureFacialFeatures, makeBackMountWingChain, buildAvianWingPlumage,
        makeSculptedPawOrHoof, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tawny_woodland', 'snowy_arctic', 'barn_cream', 'midnight_arcane'], 'tawny_woodland');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 1.30, 2.05, 1.65);
    const wingFold = clamp(options.wingFold, 0.0, 0.78, 0.12);
    const crestStyle = pick(options.crestStyle, ['horned_tufts', 'smooth_barn', 'scholar_satchel'], 'horned_tufts');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, wingFold, crestStyle, nightMode, scale: S });

    const PALETTES = {
        tawny_woodland: {
            body: '#8A5E3B', belly: '#F2E5CF', covert: '#664126', primary: '#7A5233',
            tip: '#3E2718', disc: '#F7EEDC', discRim: '#4A2F1C', beak: '#3A342E',
            eye: '#FFAE2B', leather: '#5A3A22', brass: '#D4A24C', seal: '#C93B4B'
        },
        snowy_arctic: {
            body: '#EDF2F7', belly: '#FFFFFF', covert: '#D2DCE6', primary: '#E6EDF5',
            tip: '#4E5968', disc: '#FFFFFF', discRim: '#9BA8B8', beak: '#2E333B',
            eye: '#FFD147', leather: '#4D3B2C', brass: '#D4A24C', seal: '#2F6FD6'
        },
        barn_cream: {
            body: '#C9965B', belly: '#FFF8EB', covert: '#A8743E', primary: '#BF8B50',
            tip: '#5E4229', disc: '#FFFBF2', discRim: '#8C5E35', beak: '#D9B99B',
            eye: '#261D18', leather: '#6B4226', brass: '#D4A24C', seal: '#C93B4B'
        },
        midnight_arcane: {
            body: '#353C54', belly: '#B8C2D9', covert: '#252A3D', primary: '#2F364D',
            tip: '#191D2B', disc: '#D8E0F0', discRim: '#1D2233', beak: '#2A2F3A',
            eye: '#FF9E2C', leather: '#422B24', brass: '#D4A24C', seal: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tawny_woodland;
    const eyeHex = resolveHex(accentColor, pal.eye);
    const sealHex = resolveHex(accentColor, pal.seal);

    const chestRxRaw = 0.20 * S;
    const scapulaHalfW = chestRxRaw * 0.86;
    const wingSpanWorld = wingSpan * S;
    const armTotal = Math.max(0.38 * S, wingSpanWorld * 0.5 - scapulaHalfW);

    const L = strictLayout({
        S,
        len: 0.66 * S,
        halfL: 0.33 * S,
        chestRx: chestRxRaw,
        chestRy: 0.22 * S,
        scapulaHalfW,
        wingSpan: wingSpanWorld,
        humerusLength: armTotal * 0.34,
        radiusLength: armTotal * 0.36,
        manusLength: armTotal * 0.30,
        foldedWidth: (chestRxRaw * 2.35 + (1 - wingFold) * armTotal * 1.45),
        neckH: 0.12 * S,
        neckFwd: 0.07 * S,
        headLen: 0.28 * S,
        craniumW: 0.30 * S,
        craniumH: 0.27 * S,
        tailLen: 0.30 * S,
        hasTufts: crestStyle === 'horned_tufts' || crestStyle === 'scholar_satchel',
        hasSatchel: crestStyle === 'scholar_satchel'
    });

    const matBody = makeMat('mat_owl_body', 'organic_skin', { color: pal.body, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matBelly = makeMat('mat_owl_belly', 'organic_skin', { color: pal.belly, roughness: 0.86, metalness: 0.0 });
    const matCovert = makeMat('mat_owl_covert', 'secondary_trim', { color: pal.covert, roughness: 0.74, metalness: 0.03, microKind: 'cloth_fold' });
    const matPrimary = makeMat('mat_owl_primary', 'primary_surface', { color: pal.primary, roughness: 0.70, metalness: 0.03, microKind: 'cloth_fold' });
    const matTip = makeMat('mat_owl_tip', 'secondary_trim', { color: pal.tip, roughness: 0.66, metalness: 0.04 });
    const matDisc = makeMat('mat_owl_disc', 'organic_skin', { color: pal.disc, roughness: 0.82, metalness: 0.0 });
    const matDiscRim = makeMat('mat_owl_disc_rim', 'secondary_trim', { color: pal.discRim, roughness: 0.76, metalness: 0.02 });
    const matBeak = makeMat('mat_owl_beak', 'organic_skin', { color: pal.beak, roughness: 0.34, metalness: 0.08, microKind: 'horn_bone' });
    const matLeather = makeMat('mat_owl_leather', 'cloth_accent', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_owl_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matParchment = makeMat('mat_owl_parchment', 'cloth_accent', { color: '#F5E8CE', roughness: 0.84, metalness: 0.0 });
    const matEyeRing = makeMat('mat_owl_eye_ring', 'emissive_core', {
        color: eyeHex, roughness: 0.12, metalness: 0.10,
        emissive: eyeHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: eyeHex, dayEmissiveIntensity: 0.18, nightEmissive: eyeHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matSeal = makeMat('mat_owl_seal', 'emissive_core', {
        color: sealHex, roughness: 0.24, metalness: 0.08,
        emissive: sealHex, emissiveIntensity: nightMode ? 1.25 : 0.06,
        dayEmissive: sealHex, dayEmissiveIntensity: 0.06, nightEmissive: sealHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matBreastDecal = makeCanvasDecal('decal_owl_breast', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.covert;
        ctx.lineCap = 'round';
        for (let row = 0; row < 5; row++) {
            const y = h * (0.20 + row * 0.15);
            const count = row % 2 === 0 ? 4 : 3;
            const span = w * 0.62;
            ctx.lineWidth = Math.max(4, w * 0.024);
            for (let i = 0; i < count; i++) {
                const cx = w * 0.5 + (i - (count - 1) * 0.5) * (span / 3.5);
                ctx.beginPath();
                ctx.moveTo(cx - w * 0.065, y - h * 0.028);
                ctx.quadraticCurveTo(cx, y + h * 0.036, cx + w * 0.065, y - h * 0.028);
                ctx.stroke();
            }
        }
    }, { size: 256, roughness: 0.84, metalness: 0.0, alphaTest: 0.2 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tawny_woodland;
        const eHex = rHex(applied.accentColor, p.eye);
        const sHex = rHex(applied.accentColor, p.seal);
        if (matByName.mat_owl_body) matByName.mat_owl_body.color.set(p.body);
        if (matByName.mat_owl_belly) matByName.mat_owl_belly.color.set(p.belly);
        if (matByName.mat_owl_covert) matByName.mat_owl_covert.color.set(p.covert);
        if (matByName.mat_owl_primary) matByName.mat_owl_primary.color.set(p.primary);
        if (matByName.mat_owl_tip) matByName.mat_owl_tip.color.set(p.tip);
        if (matByName.mat_owl_disc) matByName.mat_owl_disc.color.set(p.disc);
        if (matByName.mat_owl_disc_rim) matByName.mat_owl_disc_rim.color.set(p.discRim);
        if (matByName.mat_owl_beak) matByName.mat_owl_beak.color.set(p.beak);
        if (matByName.mat_owl_leather) matByName.mat_owl_leather.color.set(p.leather);
        if (matByName.mat_owl_brass) matByName.mat_owl_brass.color.set(p.brass);
        if (matByName.mat_owl_eye_ring) {
            matByName.mat_owl_eye_ring.color.set(eHex);
            setDayEmissive(matByName.mat_owl_eye_ring, eHex, 0.18);
            setNightEmissive(matByName.mat_owl_eye_ring, eHex, 1.55);
        }
        if (matByName.mat_owl_seal) {
            matByName.mat_owl_seal.color.set(sHex);
            setDayEmissive(matByName.mat_owl_seal, sHex, 0.06);
            setNightEmissive(matByName.mat_owl_seal, sHex, 1.25);
        }
    });

    // 1. Root & Nose-Up Avian Flight Pitch Offset
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-40, 40], z: [-30, 30] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.26, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.76, 0.52, 0.022 * S, {
        dorsalRidge: 0.08, sternalKeel: 0.20, bellyFlat: 0.04
    });
    const torsoMesh = markNamedPart(makeMesh('owl_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matBody));
    bodyOffset.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.34);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.62);

    // Pale speckled breast keel patch + breast barring decal
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.48, L.len * 0.68, 0.012 * S, 1 / (sMid.rx * 1.02), 0.35 / S, { oval: 0.90, segX: 12, segY: 10 });
    const bellyMesh = makeMesh('owl_breast_plumage', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.008 * S, 0.04 * S);
    bodyOffset.add(bellyMesh);
    bellyGeo.dispose();
    mountSurfaceDecal('owl_breast_bars', bellyMesh, matBreastDecal, [sMid.rx * 1.15, L.len * 0.46], {
        face: '-y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: bodyOffset
    });

    // Sculpted dorsal mantle & rump plumage (back-3/4 and top-down polish)
    for (let row = 0; row < 3; row++) {
        const zRow = (0.14 - row * 0.14) * S;
        const sl = torsoSpec.evalAtZ(zRow);
        const count = row === 1 ? 4 : 3;
        for (let i = 0; i < count; i++) {
            const frac = count === 1 ? 0 : (i / (count - 1) - 0.5) * 2;
            const ang = frac * 0.52;
            const pt = torsoSpec.evalSurfaceAt(zRow, ang, -0.004 * S);
            const fGeo = makeFeatherGeo(0.14 * S, 0.068 * S, 0.011 * S, { segL: 4, ringPts: 6, droop: 0.016 * S, side: frac >= 0 ? 'l' : 'r' });
            const fMesh = makeMesh(`owl_mantle_r${row}_${i}`, fGeo, row === 2 ? matCovert : matPrimary);
            fMesh.position.set(pt[0], pt[1], pt[2]);
            fMesh.rotation.set(0.18 + row * 0.06, Math.PI + frac * 0.18, -ang * 0.72 + (rand() - 0.5) * 0.04);
            bodyOffset.add(fMesh);
            fGeo.dispose();
        }
    }

    // 2. Fluffy Skinned Neck & Collar Ruff
    const neckRes = buildCreatureNeck(torsoSpec, bodyOffset, matBody, {
        scale: S, zNeck: L.halfL * 0.80, embedChest: 0.04 * S, embedHead: 0.03 * S,
        neckH: L.neckH, neckFwd: L.neckFwd, rBase: L.chestRy * 0.62, rMid: 0.125 * S, rTip: 0.115 * S,
        craniumW: L.craniumW, craniumH: L.craniumH, boneCount: 3, name: 'owl_neck', pivotName: 'neck_pivot'
    });
    markNamedPart(neckRes.neckPivot);

    // Layered neck ruff feathers wrapping around collar
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const surf = neckRes.evalNeckSurfaceAt(0.45, ang, -0.006 * S);
        const ruffGeo = makeRoundedBox(0.062 * S, 0.072 * S, 0.022 * S, 0.010 * S, { segments: 2, smoothness: 2.3, taper: 0.78 });
        const ruff = makeMesh(`owl_neck_ruff_${i}`, ruffGeo, Math.abs(Math.sin(ang)) < 0.6 && Math.cos(ang) < 0 ? matBelly : matCovert);
        ruff.position.set(surf.localPos[0], surf.localPos[1], surf.localPos[2]);
        ruff.rotation.set(surf.rotX + 0.25, ang, (rand() - 0.5) * 0.06);
        surf.bone.add(ruff);
        ruffGeo.dispose();
    }

    // 3. Owl Head, Heart-Shaped Facial Discs, Luminous Eyes & Ear Tufts
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, neckRes.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 30], y: [-120, 120], z: [-25, 25] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_offset', [0.22, 0, 0], [0, 0, 0], { isPreview: false });

    const headSpec = {
        headProfile: 'avian_raptor', headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        snoutW: 0.072 * S, snoutH: 0.070 * S, snoutDrop: 0.036 * S, browRidge: 0.024 * S, cheekFullness: 0.22
    };
    const headMesh = markNamedPart(makeMesh('owl_head', makeCreatureHeadLoft(headSpec), matBody));
    headOffset.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headOffset, {
        skin: matBody, trim: matBeak, horn: matBeak
    }, {
        faceHost: headOffset, archetypeRole: 'avian_raptor', irisColor: eyeHex,
        pupilShape: 'round', eyeRadius: 0.044 * S, browFierceness: 0.28, hasArticulatedJaw: true
    });

    // Twin pale facial discs + dark feathered facial disc rims + luminous iris rings
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const discPt = evalCreatureHeadPoint(headSpec, 0.72, sgn * 32, 0.002 * S);
        const discGeo = makeLatheProfile([
            [0, -0.012 * S], [0.066 * S, -0.008 * S], [0.074 * S, 0.004 * S], [0.056 * S, 0.012 * S], [0, 0.010 * S]
        ], 14);
        const disc = makeMesh(`owl_facial_disc_${tag}`, discGeo, matDisc);
        disc.position.set(discPt[0], discPt[1] - 0.006 * S, discPt[2] - 0.008 * S);
        disc.rotation.set(Math.PI * 0.5 - 0.08, 0, -sgn * 0.28);
        headOffset.add(disc);
        discGeo.dispose();

        const rimPts = [];
        for (let k = 0; k <= 10; k++) {
            const a = -Math.PI * 0.65 + (k / 10) * Math.PI * 1.45;
            rimPts.push([sgn * Math.cos(a) * 0.075 * S, Math.sin(a) * 0.072 * S, 0.005 * S]);
        }
        const rimGeo = makeTaperedTube(rimPts, [0.008 * S, 0.013 * S, 0.012 * S, 0.008 * S], 12, 6, { profile: 'd_trim' });
        const rim = makeMesh(`owl_disc_rim_${tag}`, rimGeo, matDiscRim);
        rim.position.set(discPt[0], discPt[1] - 0.006 * S, discPt[2] - 0.004 * S);
        rim.rotation.y = sgn * 0.26;
        headOffset.add(rim);
        rimGeo.dispose();

        // Nocturnal luminous eye-ring accent
        const rEyeRing = 0.045 * S;
        const ringGeo = new THREE.TorusGeometry(rEyeRing, 0.0055 * S, 6, 16);
        const eyeRing = makeMesh(`owl_eye_ring_${tag}`, ringGeo, matEyeRing, false);
        eyeRing.position.set(discPt[0] * 0.94, discPt[1] + 0.004 * S, discPt[2] + 0.014 * S);
        eyeRing.rotation.y = sgn * 0.26;
        headOffset.add(eyeRing);
        ringGeo.dispose();
    }

    // Hooked raptor upper beak nestled between facial discs
    const beakPts = [[0, 0.008 * S, L.headLen * 0.62], [0, 0.002 * S, L.headLen * 0.80], [0, -0.022 * S, L.headLen * 0.90], [0, -0.056 * S, L.headLen * 0.87]];
    const beakGeo = makeTaperedTube(beakPts, [0.026 * S, 0.020 * S, 0.012 * S, 0.003 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
    headOffset.add(makeMesh('owl_hooked_beak', beakGeo, matBeak));
    beakGeo.dispose();

    // Structural knob: Horned Ear Tufts vs Smooth Barn Brow Ridge
    if (L.hasTufts) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const tuftBase = evalCreatureHeadPoint(headSpec, 0.44, sgn * 48, -0.012 * S);
            const tuftPivot = markNamedPart(makeBonePivot(`ear_tuft_${tag}_pivot`, headOffset, tuftBase, {
                role: 'ear_tuft', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-25, 25], z: [-25, 25] }
            }));
            for (let t = 0; t < 3; t++) {
                const lenT = (0.14 - t * 0.024) * S;
                const fGeo = makeFeatherGeo(lenT, (0.036 - t * 0.005) * S, 0.008 * S, { segL: 4, ringPts: 6, droop: -0.012 * S, side: tag });
                const fMesh = makeMesh(`owl_ear_tuft_${tag}_${t}`, fGeo, t === 0 ? matTip : matCovert);
                fMesh.position.set(sgn * t * 0.008 * S, -t * 0.008 * S, -t * 0.010 * S);
                fMesh.rotation.set(-0.62 - t * 0.08, Math.PI + sgn * (0.44 + t * 0.10), sgn * (0.32 + t * 0.08));
                tuftPivot.add(fMesh);
                fGeo.dispose();
            }
        }
    } else {
        const browPt = evalCreatureHeadPoint(headSpec, 0.62, 0, -0.006 * S);
        const browGeo = makeRoundedBox(0.14 * S, 0.034 * S, 0.056 * S, 0.012 * S, { segments: 2, smoothness: 2.4 });
        const browCap = makeMesh('owl_barn_brow_crest', browGeo, matDiscRim);
        browCap.position.set(0, browPt[1] + 0.006 * S, browPt[2] - 0.012 * S);
        headOffset.add(browCap);
        browGeo.dispose();
    }

    // 4. 3-Stage Z-Fold Avian Wings + 3-Tier Plumage
    const wingChains = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const chain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body', wingType: 'avian', scale: S,
            scapulaPos: [sgn * L.scapulaHalfW, sFront.topY - 0.055 * S, L.halfL * 0.24],
            humerusLength: L.humerusLength, radiusLength: L.radiusLength, manusLength: L.manusLength,
            foldAmount: wingFold
        });
        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);
        buildAvianWingPlumage(chain, {
            primary: matPrimary, covert: matCovert, tip: matTip, frame: matBody
        }, {
            scale: S, style: 'avian_organic', scapularCount: 4, secondaryCount: 7, primaryCount: 8, chordScale: 1.06
        });
        wingChains[side] = chain;
    }

    // 5. Fanned Avian Tail (Rectrices + Upper Covert Bridge)
    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyOffset, [0, sRear.cy, -L.halfL + 0.04 * S], {
        role: 'tail_fan', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-35, 35], y: [-25, 25] }
    }));
    const tailBone1 = makeBonePivot('tail_1_bone', tailPivot, [0, 0, -0.05 * S], {
        role: 'tail_fan_tip', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-20, 20], y: [-15, 15] }
    });
    const tailBridgeGeo = makeRoundedBox(0.14 * S, 0.068 * S, 0.12 * S, 0.022 * S, { segments: 2, smoothness: 2.4, taper: 0.72 });
    const tailBridge = makeMesh('owl_tail_coverts', tailBridgeGeo, matCovert);
    tailBridge.position.set(0, 0.008 * S, -0.02 * S);
    tailPivot.add(tailBridge);
    tailBridgeGeo.dispose();

    for (let i = 0; i < 7; i++) {
        const frac = (i / 6 - 0.5) * 2;
        const fLen = L.tailLen * (1.0 - Math.abs(frac) * 0.14);
        const fGeo = makeFeatherGeo(fLen, 0.062 * S, 0.009 * S, { segL: 5, ringPts: 6, droop: 0.018 * S, side: frac >= 0 ? 'l' : 'r' });
        const fMesh = makeMesh(`owl_tail_feather_${i}`, fGeo, Math.abs(i - 3) % 2 === 0 ? matPrimary : matTip);
        fMesh.position.set(frac * 0.042 * S, -Math.abs(frac) * 0.006 * S, 0.02 * S);
        fMesh.rotation.set(0.08, Math.PI + frac * 0.36, -frac * 0.08);
        tailBone1.add(fMesh);
        fGeo.dispose();
    }

    // 6. Tucked Feathered Owl Legs, Gripping Talons & Asymmetric Brass Leg Band
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const legPivot = markNamedPart(mountPivotAtLocal(`leg_${side}_pivot`, bodyOffset, [sgn * L.chestRx * 0.44, sRear.botY + 0.03 * S, -L.halfL * 0.24], {
            role: 'tucked_talon', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 45], z: [-20, 20] }
        }));
        const drumGeo = makeLatheProfile([
            [0, 0.02 * S], [0.052 * S, 0.01 * S], [0.046 * S, -0.05 * S], [0.032 * S, -0.10 * S], [0, -0.11 * S]
        ], 10);
        const drum = makeMesh(`owl_leg_plumage_${side}`, drumGeo, matBelly);
        drum.rotation.x = 0.55;
        legPivot.add(drum);
        drumGeo.dispose();

        const talonGroup = makeSculptedPawOrHoof(`owl_talon_${side}`, 'reptile_talon', {
            primary: matBeak, skin: matBeak, claw: matTip, trim: matBelly
        }, { scale: S * 0.52 });
        talonGroup.position.set(0, -0.095 * S, -0.055 * S);
        talonGroup.rotation.set(0.68, 0, 0);
        legPivot.add(talonGroup);

        // Asymmetric brass courier leg band on left leg
        if (side === 'l') {
            const rBand = 0.030 * S;
            const bandGeo = new THREE.TorusGeometry(rBand, 0.0065 * S, 6, 14);
            const band = makeMesh('owl_courier_leg_band', bandGeo, matBrass);
            band.position.set(0, -0.072 * S, -0.040 * S);
            band.rotation.x = Math.PI * 0.5 + 0.55;
            legPivot.add(band);
            bandGeo.dispose();
        }
    }

    // 7. Macro Asymmetric Focal Accent: Leather Scholar Courier Satchel & Scroll (right flank)
    if (L.hasSatchel) {
        const harnessPts = [];
        for (let i = 0; i <= 14; i++) {
            const ang = (i / 14) * Math.PI * 2;
            const p = torsoSpec.evalSurfaceAt(0.05 * S, ang, 0.006 * S);
            harnessPts.push(p);
        }
        const strapGeo = makeTaperedTube(harnessPts, 0.014 * S, 18, 6, { profile: 'strap', closed: true });
        bodyOffset.add(makeMesh('owl_satchel_strap', strapGeo, matLeather));
        strapGeo.dispose();

        const satchelAnchor = torsoSpec.evalSurfaceAt(-0.02 * S, -Math.PI * 0.62, 0.012 * S);
        const satchelGroup = new THREE.Group();
        satchelGroup.name = 'owl_scholar_satchel';
        satchelGroup.position.set(satchelAnchor[0], satchelAnchor[1], satchelAnchor[2]);
        satchelGroup.rotation.set(0.10, -0.25, -0.52);
        bodyOffset.add(satchelGroup);

        const bagGeo = makeRoundedBox(0.068 * S, 0.115 * S, 0.135 * S, 0.014 * S, { segments: 2, smoothness: 2.3 });
        satchelGroup.add(makeMesh('owl_satchel_body', bagGeo, matLeather));
        bagGeo.dispose();

        const flapGeo = makeRoundedBox(0.074 * S, 0.052 * S, 0.142 * S, 0.010 * S, { segments: 2, smoothness: 2.3 });
        const flap = makeMesh('owl_satchel_flap', flapGeo, matCovert);
        flap.position.set(-0.006 * S, 0.036 * S, 0);
        satchelGroup.add(flap);
        flapGeo.dispose();

        const claspGeo = makeRoundedBox(0.016 * S, 0.028 * S, 0.034 * S, 0.004 * S, { segments: 2 });
        const clasp = makeMesh('owl_satchel_clasp', claspGeo, matBrass);
        clasp.position.set(-0.038 * S, 0.014 * S, 0);
        satchelGroup.add(clasp);
        claspGeo.dispose();

        const rScroll = 0.020 * S;
        const scrollGeo = makeLatheProfile([
            [0, -0.088 * S], [rScroll, -0.088 * S], [rScroll, 0.088 * S], [0, 0.088 * S]
        ], 10);
        const scroll = makeMesh('owl_courier_scroll', scrollGeo, matParchment);
        scroll.rotation.x = Math.PI * 0.5;
        scroll.position.set(-0.012 * S, 0.068 * S, 0.012 * S);
        satchelGroup.add(scroll);
        scrollGeo.dispose();

        const waxGeo = new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.008 * S, 10);
        const wax = makeMesh('owl_scroll_wax_seal', waxGeo, matSeal, false);
        wax.rotation.z = Math.PI * 0.5;
        wax.position.set(-0.032 * S, 0.068 * S, 0.012 * S);
        satchelGroup.add(wax);
        waxGeo.dispose();
    }

    // 8. Standard Sockets & Colliders
    addSocket('head_top', headOffset, [0, L.craniumH * 0.52, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headOffset, face?.jawMouthAnchorLocal || [0, -0.03 * S, L.headLen * 0.88], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('talon_carry', bodyOffset, [0, sRear.botY - 0.12 * S, -L.halfL * 0.30], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(torsoMesh, { name: 'col_owl_body', type: 'capsule', axis: 'z', parentNode: bodyOffset, layer: 'creature' });
    addAutoCollider(wingChains.l.elbowPivot, { name: 'col_owl_wing_l', type: 'box', parentNode: wingChains.l.elbowPivot, layer: 'creature' });
    addAutoCollider(wingChains.r.elbowPivot, { name: 'col_owl_wing_r', type: 'box', parentNode: wingChains.r.elbowPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(L.wingSpan.toFixed(4)),
            humerusLength: Number(L.humerusLength.toFixed(4)),
            radiusLength: Number(L.radiusLength.toFixed(4)),
            manusLength: Number(L.manusLength.toFixed(4)),
            foldedWidth: Number(L.foldedWidth.toFixed(4))
        }
    });
}