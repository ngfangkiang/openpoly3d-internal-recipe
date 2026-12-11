// Asset: oversized_ladybug | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Oversized vinyl-chibi 7-spot ladybug with hinged glossy elytra, deployable hindwings,
// arthropod compound eyes, clubbed antennae, 6 articulated hexapod legs, and asymmetric dewdrop clover accent.

export const meta = {
    id: 'oversized_ladybug',
    name: 'Oversized Ladybug',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['multiped_creature', 'openable_elytra', 'rideable_mount'],
    sceneTags: ['insect', 'ladybug', 'beetle', 'oversized', 'micro', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_crimson', options: ['classic_crimson', 'sunburst_amber', 'emerald_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.12, min: 0.94, max: 1.32, step: 0.06 },
        elytraOpen: { type: 'number', group: 'structure', default: 0.15, min: 0.0, max: 0.85, step: 0.15 },
        hasDewdropCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Seven-Spot', values: { colorway: 'classic_crimson', accentColor: '', bodyLength: 1.12, elytraOpen: 0.15, hasDewdropCrown: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Garden Dome', values: { colorway: 'classic_crimson', accentColor: '', bodyLength: 0.94, elytraOpen: 0.0, hasDewdropCrown: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Flight-Ready Giant', values: { colorway: 'sunburst_amber', accentColor: '', bodyLength: 1.32, elytraOpen: 0.75, hasDewdropCrown: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Bioluminescent Jade', values: { colorway: 'emerald_jade', accentColor: '#00E5FF', bodyLength: 1.12, elytraOpen: 0.45, hasDewdropCrown: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Amber Glider', values: { colorway: 'sunburst_amber', accentColor: '#FF9E2C', bodyLength: 1.06, elytraOpen: 0.60, hasDewdropCrown: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['oversized_clover_patch', 'giant_mushroom_stool', 'stag_beetle_guardian', 'morning_dewdrop_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        makeLoftSurface, makeTaperedTube, makeBeveledExtrude, makeSmoothBlob, makeRoundedBox,
        buildMechanicalLeg, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_crimson', 'sunburst_amber', 'emerald_jade'], 'classic_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.94, 1.32, 1.12);
    const elytraOpen = clamp(options.elytraOpen, 0.0, 0.85, 0.15);
    const hasDewdropCrown = options.hasDewdropCrown !== undefined ? Boolean(options.hasDewdropCrown) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, elytraOpen, hasDewdropCrown, nightMode, scale: S });

    const PALETTES = {
        classic_crimson: { shell: '#C92A38', chitin: '#1E222A', belly: '#2E2A33', cream: '#FFF6E5', wing: '#E6B96E', eye: '#D4A24C', glow: '#FF9E2C' },
        sunburst_amber: { shell: '#E28422', chitin: '#271E19', belly: '#362B25', cream: '#FFF2D6', wing: '#F0C97A', eye: '#7AC4E6', glow: '#FF9E2C' },
        emerald_jade: { shell: '#288C6A', chitin: '#1B242E', belly: '#26313D', cream: '#E2F8F0', wing: '#7CD8D0', eye: '#58E0C8', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bodyLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        bodyRx: 0.36 * S,
        bodyRy: 0.23 * S,
        hipY: 0.34 * S,
        pronotumZ: bodyLength * 0.34 * S,
        pronotumLen: 0.24 * S,
        pronotumW: 0.54 * S,
        pronotumH: 0.26 * S,
        hingeZ: bodyLength * 0.24 * S,
        hingeY: 0.17 * S,
        elytraLen: bodyLength * 0.78 * S,
        elytraRx: 0.42 * S,
        elytraRy: 0.34 * S,
        domeTopY: 0.47 * S,
        headLen: 0.24 * S,
        craniumW: 0.31 * S,
        craniumH: 0.22 * S,
        headZ: bodyLength * 0.48 * S,
        headY: -0.02 * S,
        frontLegZ: bodyLength * 0.22 * S,
        midLegZ: 0.01 * S,
        rearLegZ: -bodyLength * 0.24 * S
    });

    const matShell = makeMat('mat_elytra_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.14, metalness: 0.06,
        clearcoat: 0.72, clearcoatRoughness: 0.10, hdrClearcoat: 0.85,
        aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matChitin = makeMat('mat_chitin_dark', 'organic_skin', {
        color: pal.chitin, roughness: 0.38, metalness: 0.08,
        microKind: 'scales', aoShadowTint: 'plum_vinyl', airbrushGradient: 0.08
    });
    const matBelly = makeMat('mat_belly_sternum', 'secondary_trim', {
        color: pal.belly, roughness: 0.64, metalness: 0.04, microKind: 'hide_wrinkle'
    });
    const matSpot = makeMat('mat_spot_black', 'secondary_trim', {
        color: '#171A21', roughness: 0.22, metalness: 0.06
    });
    const matCream = makeMat('mat_cream_marking', 'organic_skin', {
        color: pal.cream, roughness: 0.44, metalness: 0.02, aoShadowTint: 'warm_peach'
    });
    const matClaw = makeMat('mat_mandible_claw', 'metal_hardware', {
        color: '#8C6239', roughness: 0.30, metalness: 0.42
    });
    const matWing = makeMat('mat_wing_membrane', 'glass_clear', {
        color: pal.wing, roughness: 0.12, metalness: 0.08,
        transparent: true, opacity: 0.56, depthWrite: false, side: THREE.DoubleSide
    });
    const matDew = makeMat('mat_dewdrop_glass', 'glass_clear', {
        color: '#C8F2FF', roughness: 0.06, metalness: 0.12,
        transparent: true, opacity: 0.76, depthWrite: false
    });
    const matLeaf = makeMat('mat_clover_leaf', 'cloth_accent', {
        color: '#469C4C', roughness: 0.68, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_bio_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_elytra_shell) matByName.mat_elytra_shell.color.set(p.shell);
        if (matByName.mat_chitin_dark) matByName.mat_chitin_dark.color.set(p.chitin);
        if (matByName.mat_belly_sternum) matByName.mat_belly_sternum.color.set(p.belly);
        if (matByName.mat_cream_marking) matByName.mat_cream_marking.color.set(p.cream);
        if (matByName.mat_wing_membrane) matByName.mat_wing_membrane.color.set(p.wing);
        if (matByName.mat_bio_glow) {
            matByName.mat_bio_glow.color.set(g);
            setDayEmissive(matByName.mat_bio_glow, g, 0.12);
            setNightEmissive(matByName.mat_bio_glow, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(mountPivotAtLocal('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-28, 28], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.bodyLen * 0.92, L.bodyRx, L.bodyRy, 0.96, 0.90, 0.018 * S, {
        dorsalRidge: 0, sternalKeel: 0.04, bellyFlat: 0.24
    });
    const torsoMesh = markNamedPart(makeMesh('ladybug_abdomen_core', torsoSpec.makeTorsoGeo({ tubularSeg: 14, radialSeg: 14 }), matBelly));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0);
    for (let i = 0; i < 4; i++) {
        const zRib = (-0.34 + i * 0.20) * L.bodyLen;
        const sl = torsoSpec.evalAtZ(zRib);
        const ribPts = [];
        for (let k = 0; k <= 6; k++) {
            const a = -Math.PI * 0.38 + (k / 6) * Math.PI * 0.76;
            ribPts.push([Math.sin(a) * sl.rx * 0.98, sl.cy - Math.cos(a) * sl.ry * 0.94, zRib]);
        }
        const ribGeo = makeTaperedTube(ribPts, [0.016 * S, 0.022 * S, 0.016 * S], 8, 6, { profile: 'd_trim' });
        bodyPivot.add(makeMesh(`abdomen_sternite_${i + 1}`, ribGeo, matChitin));
        ribGeo.dispose();
    }

    const dorsalDeckGeo = makeRoundedBox(L.bodyRx * 1.45, 0.06 * S, L.elytraLen * 0.74, 0.024 * S, 2, 2.2);
    const dorsalDeck = makeMesh('abdomen_dorsal_tergite', dorsalDeckGeo, matChitin);
    dorsalDeck.position.set(0, sMid.topY - 0.025 * S, -L.halfL * 0.12);
    bodyPivot.add(dorsalDeck);
    dorsalDeckGeo.dispose();

    const pronotumGeo = makeRoundedBox(L.pronotumW, L.pronotumH, L.pronotumLen, 0.08 * S, 3, 2.45, 0.86);
    const pronotumMesh = markNamedPart(makeMesh('ladybug_pronotum', pronotumGeo, matChitin));
    pronotumMesh.position.set(0, 0.11 * S, L.pronotumZ);
    pronotumMesh.rotation.x = 0.22;
    bodyPivot.add(pronotumMesh);
    pronotumGeo.dispose();

    const cheekPatchGeo = makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 0.72, scaleY: 0.95, scaleZ: 1.15 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const patch = makeMesh(`pronotum_patch_${side}`, cheekPatchGeo, matCream);
        patch.position.set(sgn * (L.pronotumW * 0.39), 0.12 * S, L.pronotumZ + 0.025 * S);
        patch.rotation.set(0.20, sgn * 0.42, -sgn * 0.34);
        bodyPivot.add(patch);
    }
    cheekPatchGeo.dispose();

    const scutellumGeo = makeBeveledExtrude([
        [-0.062 * S, 0.045 * S], [0.062 * S, 0.045 * S], [0, -0.068 * S]
    ], 0.032 * S, 0.008 * S, { axis: 'y', cornerRadius: 0.014 * S });
    const scutellumMesh = makeMesh('ladybug_scutellum', scutellumGeo, matChitin);
    scutellumMesh.position.set(0, L.hingeY + 0.068 * S, L.hingeZ - 0.025 * S);
    scutellumMesh.rotation.x = 0.24;
    bodyPivot.add(scutellumMesh);
    scutellumGeo.dispose();

    const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', bodyPivot, [0, L.headY, L.headZ], {
        role: 'head_look', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 22], y: [-32, 32], z: [-18, 18] }
    }));
    const headSpec = {
        headProfile: 'arthropod_insect',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.craniumW * 0.62,
        snoutH: L.craniumH * 0.56,
        snoutDrop: 0.02 * S,
        browRidge: 0.015 * S
    };
    const headGeo = makeCreatureHeadLoft(headSpec);
    const headMesh = markNamedPart(makeMesh('ladybug_head', headGeo, matChitin));
    headPivot.add(headMesh);
    headGeo.dispose();

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matChitin, primary: matChitin, trim: matCream, horn: matClaw, trimDark: matChitin
    }, {
        archetypeRole: 'arthropod_insect',
        irisColor: pal.eye,
        eyeRadius: 0.052 * S,
        hasArticulatedJaw: false
    });

    const rClub = 0.024 * S;
    const clubGeo = makeSmoothBlob(rClub, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.42 });
    const tipRingGeo = new THREE.TorusGeometry(rClub * 0.72, 0.005 * S, 6, 10);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const antRoot = evalCreatureHeadPoint(headSpec, 0.62, sgn * 36, -0.010 * S);
        const antPivot = markNamedPart(mountPivotAtLocal(`antenna_${side}_pivot`, headPivot, antRoot, {
            role: 'antenna_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-28, 28], y: [-24, 24], z: [-22, 22] }
        }));
        const asymTilt = side === 'l' ? 0.14 : -0.04;
        const antOff = makeOffsetGroup(antPivot, `antenna_${side}_offset`, { rot: [-0.12, sgn * 0.14, asymTilt], pos: [0, 0, 0] });
        const antPts = [
            [0, 0, -0.01 * S],
            [sgn * 0.055 * S, 0.068 * S, 0.065 * S],
            [sgn * 0.115 * S, 0.095 * S, 0.145 * S],
            [sgn * 0.148 * S, 0.082 * S, 0.198 * S]
        ];
        const antGeo = makeTaperedTube(antPts, [0.012 * S, 0.010 * S, 0.009 * S, 0.011 * S], 10, 6);
        antOff.add(makeMesh(`ladybug_antenna_${side}`, antGeo, matChitin));
        antGeo.dispose();

        const club = makeMesh(`ladybug_antenna_club_${side}`, clubGeo, matChitin);
        club.position.set(antPts[3][0], antPts[3][1], antPts[3][2] + 0.012 * S);
        club.rotation.y = sgn * 0.35;
        antOff.add(club);

        const glowRing = makeMesh(`ladybug_antenna_ring_${side}`, tipRingGeo, matGlow, false);
        glowRing.position.set(antPts[3][0], antPts[3][1], antPts[3][2] - 0.004 * S);
        glowRing.rotation.y = sgn * 0.35;
        antOff.add(glowRing);
    }
    clubGeo.dispose();
    tipRingGeo.dispose();

    const makeElytronProfile = (sgn, thick) => {
        const pts = [];
        const nArc = 9;
        for (let i = 0; i <= nArc; i++) {
            const a = (i / nArc) * Math.PI * 0.52;
            const px = sgn * Math.sin(a);
            const py = Math.cos(a) - 0.65;
            pts.push([px, py]);
        }
        for (let i = nArc; i >= 0; i--) {
            const a = (i / nArc) * Math.PI * 0.52;
            const px = sgn * Math.max(0.01, Math.sin(a) * (1 - thick));
            const py = (Math.cos(a) - 0.65) - thick * 0.85;
            pts.push([px, py]);
        }
        return pts;
    };

    const elytraOffsets = {};
    const spotConfigs = [
        { u: 0.24, ang: 0.54, r: 0.072 },
        { u: 0.52, ang: 0.26, r: 0.084 },
        { u: 0.66, ang: 0.72, r: 0.068 },
        { u: 0.16, ang: 0.08, r: 0.056 }
    ];

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const elytronPivot = markNamedPart(mountPivotAtLocal(`elytron_${side}_pivot`, bodyPivot, [sgn * 0.022 * S, L.hingeY, L.hingeZ], {
            role: 'wing_case_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-8, 52], y: sgn > 0 ? [-45, 6] : [-6, 45], z: sgn > 0 ? [-8, 45] : [-45, 8] }
        }));
        const openPitch = elytraOpen * 0.52;
        const openYaw = -sgn * elytraOpen * 0.44;
        const openRoll = sgn * elytraOpen * 0.36;
        const elytronOff = makeOffsetGroup(elytronPivot, `elytron_${side}_offset`, {
            rot: [openPitch, openYaw, openRoll],
            pos: [0, 0, 0]
        });
        elytraOffsets[side] = elytronOff;

        const baseProf = makeElytronProfile(sgn, 0.13);
        const pathPts = [];
        const stations = [];
        const nSt = 8;
        for (let i = 0; i <= nSt; i++) {
            const t = i / nSt;
            const z = -t * L.elytraLen;
            const yArc = Math.sin(t * Math.PI) * 0.11 * S - t * 0.06 * S;
            pathPts.push([0, yArc, z]);
            const env = Math.max(0.10, Math.pow(Math.sin(Math.min(0.98, Math.max(0.06, t)) * Math.PI), 0.56));
            stations.push({
                t,
                profile: baseProf,
                scaleX: L.elytraRx * env,
                scaleY: L.elytraRy * env
            });
        }
        const shellGeo = makeLoftSurface(pathPts, stations, {
            tubularSeg: 14, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
        });
        elytronOff.add(markNamedPart(makeMesh(`ladybug_elytron_${side}`, shellGeo, matShell)));
        shellGeo.dispose();

        const rimPts = [];
        for (let i = 0; i <= 8; i++) {
            const t = i / 8;
            const z = -t * L.elytraLen;
            const env = Math.max(0.10, Math.pow(Math.sin(Math.min(0.98, Math.max(0.06, t)) * Math.PI), 0.56));
            const yArc = Math.sin(t * Math.PI) * 0.11 * S - t * 0.06 * S;
            const aRim = Math.PI * 0.50;
            rimPts.push([sgn * Math.sin(aRim) * L.elytraRx * env, yArc + (Math.cos(aRim) - 0.65) * L.elytraRy * env, z]);
        }
        const rimGeo = makeTaperedTube(rimPts, [0.013 * S, 0.018 * S, 0.012 * S], 12, 6);
        elytronOff.add(makeMesh(`elytron_rim_${side}`, rimGeo, matChitin));
        rimGeo.dispose();

        for (let si = 0; si < spotConfigs.length; si++) {
            const sc = spotConfigs[si];
            const t = sc.u;
            const env = Math.max(0.10, Math.pow(Math.sin(t * Math.PI), 0.56));
            const z = -t * L.elytraLen;
            const yArc = Math.sin(t * Math.PI) * 0.11 * S - t * 0.06 * S;
            const a = sc.ang * Math.PI * 0.50;
            const sx = sgn * Math.sin(a) * L.elytraRx * env * 0.99;
            const sy = yArc + (Math.cos(a) - 0.65) * L.elytraRy * env * 0.99;
            const rSpot = sc.r * S;
            const spotGeo = makeSmoothBlob(rSpot, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.0, scaleY: 0.28, scaleZ: 1.08 });
            const spotMesh = makeMesh(`elytron_spot_${side}_${si + 1}`, spotGeo, matSpot, false);
            spotMesh.userData.aoOccluder = false;
            spotMesh.position.set(sx, sy, z);
            spotMesh.rotation.set((t - 0.45) * 0.68, 0, -sgn * a * 0.88);
            elytronOff.add(spotMesh);
            spotGeo.dispose();
        }
    }

    if (elytraOpen > 0.05) {
        const wingShape = [
            [0, 0], [0.22 * S, 0.06 * S], [0.54 * S, 0.04 * S], [0.74 * S, -0.05 * S],
            [0.64 * S, -0.18 * S], [0.36 * S, -0.22 * S], [0.10 * S, -0.14 * S]
        ];
        const wingGeoL = makeBeveledExtrude(wingShape, 0.008 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.03 * S });
        const wingShapeR = wingShape.map(([x, z]) => [-x, z]).reverse();
        const wingGeoR = makeBeveledExtrude(wingShapeR, 0.008 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.03 * S });

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const hwPivot = markNamedPart(mountPivotAtLocal(`hindwing_${side}_pivot`, bodyPivot, [sgn * 0.08 * S, L.hingeY - 0.03 * S, L.hingeZ - 0.06 * S], {
                role: 'hindwing_flap', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'y', 'z'],
                limitsDeg: { x: [-25, 25], y: sgn > 0 ? [-35, 35] : [-35, 35], z: [-45, 45] }
            }));
            const spread = clamp((elytraOpen - 0.05) / 0.80, 0.15, 1.0, 0.5);
            const hwOff = makeOffsetGroup(hwPivot, `hindwing_${side}_offset`, {
                rot: [0.10 * spread, -sgn * (0.48 - spread * 0.34), sgn * (0.12 + spread * 0.22)],
                pos: [0, 0, 0]
            });
            const wMesh = makeMesh(`ladybug_hindwing_${side}`, side === 'l' ? wingGeoL : wingGeoR, matWing, false);
            wMesh.receiveShadow = false;
            hwOff.add(wMesh);

            const veinMainGeo = makeTaperedTube([
                [0, 0.005 * S, 0],
                [sgn * 0.32 * S, 0.008 * S, 0.025 * S],
                [sgn * 0.66 * S, 0.004 * S, -0.04 * S]
            ], [0.009 * S, 0.006 * S, 0.003 * S], 8, 5);
            hwOff.add(makeMesh(`hindwing_vein_main_${side}`, veinMainGeo, matGlow, false));
            veinMainGeo.dispose();

            const veinSubGeo = makeTaperedTube([
                [sgn * 0.12 * S, 0.005 * S, -0.02 * S],
                [sgn * 0.38 * S, 0.006 * S, -0.10 * S],
                [sgn * 0.54 * S, 0.004 * S, -0.15 * S]
            ], [0.006 * S, 0.004 * S, 0.002 * S], 6, 5);
            hwOff.add(makeMesh(`hindwing_vein_sub_${side}`, veinSubGeo, matGlow, false));
            veinSubGeo.dispose();
        }
        wingGeoL.dispose();
        wingGeoR.dispose();
    }

    if (hasDewdropCrown) {
        const hostElytron = elytraOffsets.l;
        const dewSpecs = [
            { pos: [0.19 * S, 0.145 * S, -0.22 * S], r: 0.044 * S },
            { pos: [0.27 * S, 0.105 * S, -0.31 * S], r: 0.029 * S },
            { pos: [0.14 * S, 0.155 * S, -0.33 * S], r: 0.024 * S }
        ];
        for (let i = 0; i < dewSpecs.length; i++) {
            const d = dewSpecs[i];
            const dGeo = makeSmoothBlob(d.r, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.05 });
            const dMesh = makeMesh(`dewdrop_gem_${i + 1}`, dGeo, matDew, false);
            dMesh.position.set(d.pos[0], d.pos[1], d.pos[2]);
            hostElytron.add(dMesh);
            dGeo.dispose();

            const coreGeo = new THREE.SphereGeometry(d.r * 0.34, 6, 6);
            const coreMesh = makeMesh(`dewdrop_core_${i + 1}`, coreGeo, matGlow, false);
            coreMesh.position.set(d.pos[0], d.pos[1] - d.r * 0.12, d.pos[2]);
            hostElytron.add(coreMesh);
            coreGeo.dispose();
        }

        const leafBase = [0.24 * S, 0.11 * S, -0.11 * S];
        const stemGeo = makeTaperedTube([
            [leafBase[0] - 0.03 * S, leafBase[1] - 0.02 * S, leafBase[2] + 0.03 * S],
            [leafBase[0] + 0.01 * S, leafBase[1] + 0.045 * S, leafBase[2] + 0.01 * S]
        ], [0.008 * S, 0.005 * S], 6, 5);
        hostElytron.add(makeMesh('clover_stem', stemGeo, matLeaf));
        stemGeo.dispose();

        const leafletGeo = makeSmoothBlob(0.048 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.05, scaleY: 0.24, scaleZ: 1.25 });
        for (let k = 0; k < 3; k++) {
            const ang = (k / 3) * Math.PI * 2 + 0.35;
            const lf = makeMesh(`clover_leaflet_${k + 1}`, leafletGeo, matLeaf);
            lf.position.set(
                leafBase[0] + 0.01 * S + Math.cos(ang) * 0.042 * S,
                leafBase[1] + 0.052 * S,
                leafBase[2] + 0.01 * S + Math.sin(ang) * 0.042 * S
            );
            lf.rotation.set(0.18, -ang, -0.26);
            hostElytron.add(lf);
        }
        leafletGeo.dispose();
    }

    const legPairSpecs = [
        { idx: 1, zCoxa: L.frontLegZ, zKnee: L.frontLegZ + 0.11 * S, zFoot: L.frontLegZ + 0.20 * S, xOut: 0.56 * S, xFoot: 0.46 * S },
        { idx: 2, zCoxa: L.midLegZ, zKnee: L.midLegZ + 0.01 * S, zFoot: L.midLegZ + 0.01 * S, xOut: 0.60 * S, xFoot: 0.50 * S },
        { idx: 3, zCoxa: L.rearLegZ, zKnee: L.rearLegZ - 0.12 * S, zFoot: L.rearLegZ - 0.22 * S, xOut: 0.56 * S, xFoot: 0.45 * S }
    ];
    const rCoxa = 0.042 * S;
    const rKnee = 0.032 * S;
    const coxaGeo = new THREE.SphereGeometry(rCoxa, 8, 6);
    const kneeGeo = new THREE.SphereGeometry(rKnee, 8, 6);
    const footPadGeo = makeRoundedBox(0.072 * S, 0.036 * S, 0.088 * S, 0.014 * S, 2, 2.2);
    const clawGeo = makeSmoothBlob(0.014 * S, { wSeg: 6, hSeg: 5, amp: 0, scaleX: 0.65, scaleY: 0.65, scaleZ: 1.85 });

    let legLenSum = 0;
    let legLenCount = 0;
    const footLocalY = -L.hipY + 0.018 * S;

    for (const lp of legPairSpecs) {
        const sLeg = torsoSpec.evalAtZ(lp.zCoxa);
        const coxaY = sLeg.cy - sLeg.ry * 0.48;
        const coxaX = sLeg.rx * 0.72;
        const kneeY = coxaY + 0.06 * S;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const prefix = `leg_${side}${lp.idx}`;
            const leg = buildMechanicalLeg(prefix, bodyPivot, {
                coxaPos: [sgn * coxaX, coxaY, lp.zCoxa],
                kneePos: [sgn * lp.xOut, kneeY, lp.zKnee],
                footPos: [sgn * lp.xFoot, footLocalY, lp.zFoot],
                includeFemurPivot: true,
                includeAnklePivot: false,
                coxaAxes: ['y', 'z'],
                coxaLimitsDeg: { y: [-28, 28], z: [-18, 18] },
                femurLimitsDeg: { x: [-35, 35] },
                kneeLimitsDeg: { x: [-40, 55] }
            });
            legLenSum += leg.legLength;
            legLenCount += 1;

            const coxaMesh = makeMesh(`${prefix}_coxa`, coxaGeo, matChitin);
            leg.femurHost.add(coxaMesh);

            makeStrutBetween(`${prefix}_femur`, [0, 0, 0], leg.femurEndLocal, [0.036 * S, 0.028 * S], matChitin, {
                embed: 0.014 * S, radialSeg: 8, parent: leg.femurHost
            });

            const kneeCap = makeMesh(`${prefix}_knee_cap`, kneeGeo, matChitin);
            kneeCap.position.set(leg.femurEndLocal[0], leg.femurEndLocal[1], leg.femurEndLocal[2]);
            leg.femurHost.add(kneeCap);

            makeStrutBetween(`${prefix}_tibia`, [0, 0, 0], leg.footEndLocal, [0.026 * S, 0.020 * S], matChitin, {
                embed: 0.014 * S, radialSeg: 8, parent: leg.kneePivot
            });

            const footPad = makeMesh(`${prefix}_tarsus_pad`, footPadGeo, matChitin);
            footPad.position.set(leg.footEndLocal[0], leg.footEndLocal[1], leg.footEndLocal[2]);
            leg.kneePivot.add(footPad);

            for (const cSgn of [-1, 1]) {
                const claw = makeMesh(`${prefix}_claw_${cSgn > 0 ? 'a' : 'b'}`, clawGeo, matClaw);
                claw.position.set(
                    leg.footEndLocal[0] + cSgn * 0.018 * S,
                    leg.footEndLocal[1] - 0.004 * S,
                    leg.footEndLocal[2] + 0.042 * S
                );
                claw.rotation.set(0.25, cSgn * 0.24, 0);
                leg.kneePivot.add(claw);
            }
        }
    }
    coxaGeo.dispose();
    kneeGeo.dispose();
    footPadGeo.dispose();
    clawGeo.dispose();

    addSocket('head_top', headPivot, [0, L.craniumH * 0.50, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -L.craniumH * 0.14, L.headLen * 0.76], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('rider_seat', bodyPivot, [0, L.domeTopY + 0.01 * S, -0.02 * S], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider(bodyPivot, { name: 'col_ladybug_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headPivot, { name: 'col_ladybug_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

    const avgLegLen = legLenCount > 0 ? legLenSum / legLenCount : 0.42 * S;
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
            frontLegLength: Number(avgLegLen.toFixed(4)),
            rearLegLength: Number(avgLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontLegZ - L.rearLegZ).toFixed(4)),
            stridePhaseCount: 2
        }
    });
}