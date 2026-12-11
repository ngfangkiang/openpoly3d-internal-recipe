// Asset: giant_butterfly | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Vinyl-chibi giant swallowtail butterfly with articulated 4-wing rig, skinned abdomen, 6 tucked legs & glowing ocelli.
export const meta = {
    id: 'giant_butterfly',
    name: 'Giant Butterfly',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'wing_flap', 'pollen_glide'],
    sceneTags: ['insect', 'butterfly', 'flying', 'creature', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'monarch_amber', options: ['monarch_amber', 'morpho_azure', 'luna_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.20, min: 1.00, max: 1.45, step: 0.05 },
        wingSpan: { type: 'number', group: 'proportion', default: 2.20, min: 1.70, max: 2.70, step: 0.10 },
        hasSwallowtails: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Monarch Sovereign', values: { colorway: 'monarch_amber', accentColor: '', bodyLength: 1.20, wingSpan: 2.20, hasSwallowtails: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Meadow Skipper', values: { colorway: 'morpho_azure', accentColor: '', bodyLength: 1.00, wingSpan: 1.70, hasSwallowtails: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Luna Empress', values: { colorway: 'luna_emerald', accentColor: '', bodyLength: 1.45, wingSpan: 2.70, hasSwallowtails: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Moonlit Morpho', values: { colorway: 'morpho_azure', accentColor: '#00E5FF', bodyLength: 1.22, wingSpan: 2.30, hasSwallowtails: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sunburst Glider', values: { colorway: 'monarch_amber', accentColor: '#FF9E2C', bodyLength: 1.30, wingSpan: 2.40, hasSwallowtails: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['giant_monarch_caterpillar', 'meadow_bumblebee', 'glowing_nectar_blossom', 'jewel_scarab_beetle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureTail, makeBeveledExtrude, makeTaperedTube, makeLatheProfile, makeCurvedPatch,
        makeRoundedBox, makeFaceted, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['monarch_amber', 'morpho_azure', 'luna_emerald'], 'monarch_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.00, 1.45, 1.20);
    const wingSpan = clamp(options.wingSpan, 1.70, 2.70, 2.20);
    const hasSwallowtails = options.hasSwallowtails !== undefined ? Boolean(options.hasSwallowtails) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, wingSpan, hasSwallowtails, nightMode, scale: S });

    const PALETTES = {
        monarch_amber: {
            fuzz: '#3B2C28', chitin: '#27232B', wingMain: '#E87424', wingTrim: '#F6B94E',
            vein: '#231F26', pollen: '#E6B84C', eye: '#FF9E2C', glow: '#FFB833'
        },
        morpho_azure: {
            fuzz: '#24304A', chitin: '#1B2233', wingMain: '#2878E8', wingTrim: '#63B8FF',
            vein: '#192030', pollen: '#D4A24C', eye: '#00E5FF', glow: '#00E5FF'
        },
        luna_emerald: {
            fuzz: '#31423A', chitin: '#24302A', wingMain: '#52B87A', wingTrim: '#B2E8A4',
            vein: '#293D33', pollen: '#E8C66A', eye: '#90F0B8', glow: '#76FFCE'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.monarch_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        thoraxLen: bodyLength * 0.44 * S,
        thoraxHalfL: bodyLength * 0.22 * S,
        thoraxRx: 0.17 * S,
        thoraxRy: 0.16 * S,
        headLen: 0.28 * S,
        abdomenLen: bodyLength * 0.56 * S,
        wingHalfSpan: wingSpan * 0.5 * S,
        foreChord: wingSpan * 0.34 * S,
        hindSpan: wingSpan * 0.36 * S,
        hindChord: wingSpan * 0.30 * S,
        wingThick: 0.022 * S,
        legLen: 0.28 * S,
        hasSwallowtails
    });

    const matFuzz = makeMat('mat_bf_fuzz', 'organic_skin', {
        color: pal.fuzz, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matChitin = makeMat('mat_bf_chitin', 'primary_surface', {
        color: pal.chitin, roughness: 0.38, metalness: 0.12, microKind: 'scales'
    });
    const matWingMain = makeMat('mat_bf_wing_main', 'primary_surface', {
        color: pal.wingMain, roughness: 0.42, metalness: 0.08, microKind: 'scales'
    });
    const matWingTrim = makeMat('mat_bf_wing_trim', 'secondary_trim', {
        color: pal.wingTrim, roughness: 0.48, metalness: 0.06
    });
    const matVein = makeMat('mat_bf_vein', 'metal_hardware', {
        color: pal.vein, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.78
    });
    const matPollen = makeMat('mat_bf_pollen', 'cloth_accent', {
        color: pal.pollen, roughness: 0.70, metalness: 0.04, microKind: 'woven_basket'
    });
    const matGlow = makeMat('mat_bf_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const decalOcellus = makeCanvasDecal('decal_bf_ocellus', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        const outerGrad = ctx.createRadialGradient(cx, cy, rad * 0.15, cx, cy, rad);
        outerGrad.addColorStop(0, '#FFF6E5');
        outerGrad.addColorStop(0.28, glowHex);
        outerGrad.addColorStop(0.58, pal.vein);
        outerGrad.addColorStop(0.84, pal.wingTrim);
        outerGrad.addColorStop(1, pal.vein);
        ctx.fillStyle = outerGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.74, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#141722';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.34, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx - rad * 0.12, cy - rad * 0.12, rad * 0.11, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(cx + rad * 0.10, cy + rad * 0.08, rad * 0.055, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.24, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.monarch_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bf_fuzz) matByName.mat_bf_fuzz.color.set(p.fuzz);
        if (matByName.mat_bf_chitin) matByName.mat_bf_chitin.color.set(p.chitin);
        if (matByName.mat_bf_wing_main) matByName.mat_bf_wing_main.color.set(p.wingMain);
        if (matByName.mat_bf_wing_trim) matByName.mat_bf_wing_trim.color.set(p.wingTrim);
        if (matByName.mat_bf_vein) matByName.mat_bf_vein.color.set(p.vein);
        if (matByName.mat_bf_pollen) matByName.mat_bf_pollen.color.set(p.pollen);
        if (matByName.mat_bf_glow) {
            matByName.mat_bf_glow.color.set(g);
            setDayEmissive(matByName.mat_bf_glow, g, 0.35);
            setNightEmissive(matByName.mat_bf_glow, g, 1.65);
        }
        if (matByName.decal_bf_ocellus) {
            setDayEmissive(matByName.decal_bf_ocellus, g, 0.15);
            setNightEmissive(matByName.decal_bf_ocellus, g, 0.95);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-28, 28] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.14, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.thoraxLen, L.thoraxRx, L.thoraxRy, 0.88, 0.78, 0.02 * S, {
        dorsalRidge: 0.08, sternalKeel: 0.12
    });
    const thoraxMesh = markNamedPart(makeMesh('butterfly_thorax', torsoSpec.makeTorsoGeo(), matFuzz));
    bodyOffset.add(thoraxMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const sternumGeo = makeCurvedPatch(sMid.rx * 1.18, L.thoraxLen * 0.68, 0.012 * S, 1 / (sMid.rx * 1.02), 0, { oval: 0.86 });
    const sternumMesh = makeMesh('butterfly_sternum', sternumGeo, matChitin);
    sternumMesh.rotation.x = Math.PI * 0.5;
    sternumMesh.position.set(0, sMid.botY + 0.005 * S, 0);
    bodyOffset.add(sternumMesh);
    sternumGeo.dispose();

    const ruffPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ruffPts.push([Math.cos(a) * L.thoraxRx * 0.76, Math.sin(a) * L.thoraxRy * 0.74 + 0.01 * S, L.thoraxHalfL * 0.74]);
    }
    const ruffGeo = makeTaperedTube(ruffPts, 0.036 * S, 18, 6, { closed: true });
    bodyOffset.add(makeMesh('butterfly_neck_ruff', ruffGeo, matPollen));
    ruffGeo.dispose();

    // Hero asymmetry: woven pollen satchel & glowing dewdrop clasp on left thorax flank
    const satchelFrame = torsoSpec.evalSurfaceFrameAt(-0.04 * S, 78 * Math.PI / 180, 0.012 * S);
    const satchelGeo = makeRoundedBox(0.085 * S, 0.095 * S, 0.11 * S, 0.026 * S, { segments: 3, smoothness: 2.3 });
    const satchel = makeMesh('butterfly_pollen_satchel', satchelGeo, matPollen);
    satchel.position.set(satchelFrame.pos[0], satchelFrame.pos[1], satchelFrame.pos[2]);
    satchel.rotation.set(0.08, 0.12, -0.32);
    bodyOffset.add(satchel);
    satchelGeo.dispose();

    const dewGeo = makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0));
    const dewClasp = makeMesh('butterfly_dew_clasp', dewGeo, matGlow, false);
    dewClasp.position.set(satchelFrame.pos[0] + 0.038 * S, satchelFrame.pos[1] + 0.025 * S, satchelFrame.pos[2] + 0.022 * S);
    bodyOffset.add(dewClasp);

    // Head, compound eyes, coiled proboscis & clubbed antennae
    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyOffset, [0, 0.03 * S, L.thoraxHalfL - 0.03 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-24, 24], y: [-35, 35], z: [-18, 18] }
    }));
    const headSpec = {
        headProfile: 'arthropod_insect', headLen: L.headLen,
        craniumW: 0.24 * S, craniumH: 0.22 * S, snoutW: 0.14 * S, snoutH: 0.12 * S, snoutDrop: 0.035 * S
    };
    const headMesh = markNamedPart(makeMesh('butterfly_head', makeCreatureHeadLoft(headSpec), matChitin));
    headPivot.add(headMesh);
    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matChitin, trim: matVein }, {
        archetypeRole: 'arthropod_insect', irisColor: pal.eye, hasArticulatedJaw: false
    });

    const probPts = [];
    for (let i = 0; i <= 16; i++) {
        const t = i / 16;
        const ang = t * Math.PI * 3.1;
        const rad = (0.068 - t * 0.044) * S;
        probPts.push([0.008 * S * Math.sin(t * 2), -0.072 * S - Math.cos(ang) * rad, L.headLen * 0.56 + Math.sin(ang) * rad]);
    }
    const probGeo = makeTaperedTube(probPts, [0.015 * S, 0.011 * S, 0.007 * S, 0.004 * S], 18, 6);
    headPivot.add(makeMesh('butterfly_proboscis', probGeo, matVein));
    probGeo.dispose();

    const rClub = 0.026 * S;
    const clubProfile = [
        [0, -rClub * 1.4], [rClub * 0.55, -rClub * 0.8], [rClub, 0],
        [rClub * 0.85, rClub * 0.9], [0, rClub * 1.5]
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rootPt = evalCreatureHeadPoint(headSpec, 0.36, sgn * 34, -0.014 * S);
        const microTilt = (rand() - 0.5) * 0.025 * S;
        const tipPt = [sgn * (0.20 * S + microTilt), 0.30 * S, 0.38 * S];
        const antPts = [
            rootPt,
            [rootPt[0] + sgn * 0.05 * S, rootPt[1] + 0.14 * S, rootPt[2] + 0.12 * S],
            [rootPt[0] + sgn * 0.14 * S, rootPt[1] + 0.25 * S, rootPt[2] + 0.26 * S],
            tipPt
        ];
        const antGeo = makeTaperedTube(antPts, [0.011 * S, 0.008 * S, 0.007 * S, 0.010 * S], 14, 6);
        headPivot.add(makeMesh(`butterfly_antenna_${side}`, antGeo, matVein));
        antGeo.dispose();

        const clubGeo = makeLatheProfile(clubProfile, 10);
        const club = makeMesh(`butterfly_antenna_club_${side}`, clubGeo, matGlow, false);
        club.position.set(tipPt[0], tipPt[1], tipPt[2]);
        club.rotation.set(0.65, 0, -sgn * 0.35);
        headPivot.add(club);
        clubGeo.dispose();
    }

    // Skinned segmented abdomen with golden tergite rings
    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matChitin, {
        scale: S, style: 'terrestrial', name: 'butterfly_abdomen',
        length: L.abdomenLen, droopY: -0.07 * S,
        rBase: L.thoraxRx * 0.64, rMid: L.thoraxRx * 0.56, rTip: L.thoraxRx * 0.20,
        boneCount: 3, bonePrefix: 'tail', tubularSeg: 14, radialSeg: 10
    });
    markNamedPart(tailRes.tailPivot);
    const bandRadii = [L.thoraxRx * 0.62, L.thoraxRx * 0.56, L.thoraxRx * 0.42];
    for (let i = 0; i < tailRes.bones.length; i++) {
        const b = tailRes.bones[i];
        registerJoint(b, { role: 'abdomen_flex', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-24, 24], y: [-22, 22] } });
        const rBand = bandRadii[i] || L.thoraxRx * 0.38;
        const ringPts = [];
        for (let k = 0; k < 10; k++) {
            const a = (k / 10) * Math.PI * 2;
            ringPts.push([Math.cos(a) * rBand, Math.sin(a) * rBand * 0.96, -0.04 * S]);
        }
        const ringGeo = makeTaperedTube(ringPts, 0.012 * S, 14, 6, { closed: true });
        b.add(makeMesh(`butterfly_abdomen_band_${i + 1}`, ringGeo, matPollen));
        ringGeo.dispose();
    }

    // Sculpted 4-wing rig (Left = +X, Right = -X under +Z bodyOffset)
    const forePtsL = [
        [0.0, 0.08 * S],
        [L.wingHalfSpan * 0.34, L.foreChord * 0.66],
        [L.wingHalfSpan * 0.78, L.foreChord * 0.86],
        [L.wingHalfSpan * 0.98, L.foreChord * 0.64],
        [L.wingHalfSpan * 0.94, L.foreChord * 0.22],
        [L.wingHalfSpan * 0.76, -L.foreChord * 0.14],
        [L.wingHalfSpan * 0.44, -L.foreChord * 0.26],
        [0.0, -0.08 * S]
    ];
    const hindPtsL = [
        [0.0, 0.05 * S],
        [L.hindSpan * 0.58, L.hindChord * 0.12],
        [L.hindSpan * 0.94, -L.hindChord * 0.16],
        [L.hindSpan * 0.90, -L.hindChord * 0.58],
        [L.hindSpan * 0.56, -L.hindChord * 0.92],
        [L.hindSpan * 0.18, -L.hindChord * 0.86],
        [0.0, -L.hindChord * 0.36]
    ];

    const mirrorPts = (pts) => pts.map(([x, y]) => [-x, y]).reverse();

    const wingPivots = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;

        // Forewing
        const forePivot = markNamedPart(mountPivotAtLocal(`wing_${side}_pivot`, bodyOffset, [sgn * L.thoraxRx * 0.72, L.thoraxRy * 0.44, 0.08 * S], {
            role: 'wing_flap', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-24, 24], z: side === 'l' ? [-45, 70] : [-70, 45] }
        }));
        wingPivots[side] = forePivot;
        const foreOffset = makeOffsetGroup(forePivot, `wing_${side}_offset`, { rot: [0, 0, sgn * 0.26], pos: [0, 0, 0] });

        const fPts = side === 'l' ? forePtsL : mirrorPts(forePtsL);
        const foreGeo = makeBeveledExtrude(fPts, L.wingThick, 0.008 * S, {
            axis: 'z', cornerRadius: 0.055 * S, cornerSegments: 4, bevelSegments: 2
        });
        const foreMesh = markNamedPart(makeMesh(`butterfly_forewing_${side}`, foreGeo, matWingMain));
        foreMesh.rotation.x = Math.PI * 0.5;
        foreOffset.add(foreMesh);
        foreGeo.dispose();

        // Forewing 3D leading & radial veins (top & bottom relief)
        const veinSpecs = [
            [[0, 0.011 * S, 0.06 * S], [sgn * L.wingHalfSpan * 0.44, 0.013 * S, L.foreChord * 0.62], [sgn * L.wingHalfSpan * 0.88, 0.011 * S, L.foreChord * 0.68]],
            [[0, 0.011 * S, 0.02 * S], [sgn * L.wingHalfSpan * 0.46, 0.012 * S, L.foreChord * 0.26], [sgn * L.wingHalfSpan * 0.86, 0.011 * S, L.foreChord * 0.24]],
            [[0, 0.011 * S, -0.04 * S], [sgn * L.wingHalfSpan * 0.36, 0.012 * S, -L.foreChord * 0.08], [sgn * L.wingHalfSpan * 0.68, 0.011 * S, -L.foreChord * 0.14]]
        ];
        for (const [idx, pts] of veinSpecs.entries()) {
            const vGeo = makeTaperedTube(pts, [0.016 * S, 0.012 * S, 0.008 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
            foreOffset.add(makeMesh(`butterfly_forevein_${side}_${idx + 1}`, vGeo, matVein));
            vGeo.dispose();
        }

        // Dorsal circular eyespot decal on broad flat center of forewing
        const spotSize = Math.min(L.wingHalfSpan * 0.30, L.foreChord * 0.42);
        mountSurfaceDecal(`decal_fore_spot_${side}`, foreMesh, decalOcellus, [spotSize, spotSize], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto',
            offsetUV: [sgn * L.wingHalfSpan * 0.10, -L.foreChord * 0.06], parent: foreOffset
        });

        // Marginal bioluminescent wingtip gems (localized <= 10% emissive accent)
        const rGem = 0.026 * S;
        const gemPositions = [
            [sgn * L.wingHalfSpan * 0.84, 0.014 * S, L.foreChord * 0.50],
            [sgn * L.wingHalfSpan * 0.80, 0.014 * S, L.foreChord * 0.12]
        ];
        for (const [gIdx, gp] of gemPositions.entries()) {
            const gemGeo = makeFaceted(new THREE.OctahedronGeometry(rGem, 0));
            const gem = makeMesh(`butterfly_foregem_${side}_${gIdx + 1}`, gemGeo, matGlow, false);
            gem.position.set(gp[0], gp[1], gp[2]);
            gem.scale.set(1.0, 0.55, 1.35);
            foreOffset.add(gem);
        }

        // Hindwing (stepped slightly lower in Y for zero Z-fighting with forewing)
        const hindPivot = markNamedPart(mountPivotAtLocal(`wing_hind_${side}_pivot`, bodyOffset, [sgn * L.thoraxRx * 0.66, L.thoraxRy * 0.22, -0.08 * S], {
            role: 'wing_hind_flap', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-20, 20], z: side === 'l' ? [-40, 60] : [-60, 40] }
        }));
        const hindOffset = makeOffsetGroup(hindPivot, `wing_hind_${side}_offset`, { rot: [0, 0, sgn * 0.14], pos: [0, -0.022 * S, 0] });

        const hPts = side === 'l' ? hindPtsL : mirrorPts(hindPtsL);
        const hindGeo = makeBeveledExtrude(hPts, L.wingThick * 0.88, 0.007 * S, {
            axis: 'z', cornerRadius: 0.05 * S, cornerSegments: 4, bevelSegments: 2
        });
        const hindMesh = markNamedPart(makeMesh(`butterfly_hindwing_${side}`, hindGeo, matWingTrim));
        hindMesh.rotation.x = Math.PI * 0.5;
        hindOffset.add(hindMesh);
        hindGeo.dispose();

        const hVeinPts = [
            [[0, 0.010 * S, -0.02 * S], [sgn * L.hindSpan * 0.48, 0.011 * S, -L.hindChord * 0.18], [sgn * L.hindSpan * 0.82, 0.010 * S, -L.hindChord * 0.36]],
            [[0, 0.010 * S, -0.08 * S], [sgn * L.hindSpan * 0.34, 0.011 * S, -L.hindChord * 0.44], [sgn * L.hindSpan * 0.52, 0.010 * S, -L.hindChord * 0.78]]
        ];
        for (const [idx, pts] of hVeinPts.entries()) {
            const hvGeo = makeTaperedTube(pts, [0.013 * S, 0.010 * S, 0.007 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
            hindOffset.add(makeMesh(`butterfly_hindvein_${side}_${idx + 1}`, hvGeo, matVein));
            hvGeo.dispose();
        }

        const hindSpotSize = Math.min(L.hindSpan * 0.32, L.hindChord * 0.38);
        mountSurfaceDecal(`decal_hind_spot_${side}`, hindMesh, decalOcellus, [hindSpotSize, hindSpotSize], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto',
            offsetUV: [sgn * L.hindSpan * 0.04, L.hindChord * 0.06], parent: hindOffset
        });

        if (L.hasSwallowtails) {
            const tailPts = [
                [sgn * L.hindSpan * 0.54, 0, -L.hindChord * 0.82],
                [sgn * L.hindSpan * 0.62, -0.015 * S, -L.hindChord * 1.18],
                [sgn * L.hindSpan * 0.50, -0.025 * S, -L.hindChord * 1.56]
            ];
            const stGeo = makeTaperedTube(tailPts, [0.032 * S, 0.020 * S, 0.028 * S], 12, 6, {
                profile: 'ribbon', aspect: 0.32, normalHint: [0, 1, 0]
            });
            hindOffset.add(makeMesh(`butterfly_swallowtail_${side}`, stGeo, matVein));
            stGeo.dispose();

            const tipOrb = makeMesh(`butterfly_swallowtail_orb_${side}`, makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)), matGlow, false);
            tipOrb.position.set(tailPts[2][0], tailPts[2][1], tailPts[2][2]);
            tipOrb.scale.set(0.95, 0.55, 1.3);
            hindOffset.add(tipOrb);
        }
    }

    if (L.hasSwallowtails) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const plumePts = [
                [sgn * 0.045 * S, L.thoraxRy * 0.78, 0.08 * S],
                [sgn * 0.075 * S, L.thoraxRy * 1.18, -0.04 * S],
                [sgn * 0.055 * S, L.thoraxRy * 1.10, -0.20 * S]
            ];
            const plumeGeo = makeTaperedTube(plumePts, [0.022 * S, 0.016 * S, 0.008 * S], 10, 6);
            bodyOffset.add(makeMesh(`butterfly_dorsal_plume_${side}`, plumeGeo, matPollen));
            plumeGeo.dispose();
        }
    }

    // 6 Articulated tucked arthropod legs (3 per side)
    const legZ = [0.12 * S, -0.01 * S, -0.14 * S];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (let i = 0; i < 3; i++) {
            const legPivot = markNamedPart(mountPivotAtLocal(`leg_${side}${i + 1}_pivot`, bodyOffset, [
                sgn * L.thoraxRx * 0.54, -L.thoraxRy * 0.72, legZ[i]
            ], {
                role: 'arthropod_leg', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-28, 28] }
            }));
            const lPts = [
                [0, 0.015 * S, 0],
                [sgn * 0.055 * S, -0.095 * S, -0.02 * S - i * 0.015 * S],
                [sgn * 0.032 * S, -0.195 * S, -0.08 * S - i * 0.022 * S],
                [sgn * 0.018 * S, -L.legLen * 0.86, -0.12 * S - i * 0.025 * S]
            ];
            const legGeo = makeTaperedTube(lPts, [0.015 * S, 0.012 * S, 0.009 * S, 0.006 * S], 10, 6);
            legPivot.add(makeMesh(`butterfly_leg_${side}${i + 1}`, legGeo, matVein));
            legGeo.dispose();
        }
    }

    addSocket('head_top', headPivot, [0, 0.14 * S, 0.08 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -0.07 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('saddle_seat', bodyOffset, [0, L.thoraxRy * 0.96, -0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });

    addAutoCollider(thoraxMesh, { name: 'col_butterfly_body', type: 'capsule', axis: 'z', parentNode: bodyOffset, layer: 'creature' });
    addAutoCollider(wingPivots.l, { name: 'col_butterfly_wing_l', type: 'box', parentNode: wingPivots.l, layer: 'creature' });
    addAutoCollider(wingPivots.r, { name: 'col_butterfly_wing_r', type: 'box', parentNode: wingPivots.r, layer: 'creature' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number((L.wingHalfSpan * 2).toFixed(4)),
            legLength: Number(L.legLen.toFixed(4)),
            hipHeight: Number((L.thoraxRy * 0.72).toFixed(4)),
            stridePhaseCount: 3
        }
    });
}