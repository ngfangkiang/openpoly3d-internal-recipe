// Asset: snowy_owl | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Arctic Snowy Owl (#2C aquatic_flyer, animal_wild) with 3-stage Z-fold
// avian wings, feathered facial disc, barred dorsal mantle, fanned rectrices & optional leg courier scroll.

export const meta = {
    id: 'snowy_owl',
    name: 'Snowy Owl',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'avian_glide', 'courier_companion'],
    sceneTags: ['owl', 'snowy_owl', 'bird', 'arctic', 'raptor', 'flyer', 'vinyl_chibi'],
    region: ['arctic'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arctic_snow', options: ['arctic_snow', 'tundra_barred', 'frost_aurora'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 1.56, min: 1.28, max: 1.88, step: 0.10 },
        wingFold: { type: 'number', group: 'proportion', default: 0.12, min: 0.0, max: 0.55, step: 0.05 },
        hasCourierScroll: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arctic Glider', values: { colorway: 'arctic_snow', accentColor: '', wingSpan: 1.56, wingFold: 0.12, hasCourierScroll: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Fledgling Owlet', values: { colorway: 'tundra_barred', accentColor: '', wingSpan: 1.28, wingFold: 0.25, hasCourierScroll: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Great Snowy Monarch', values: { colorway: 'arctic_snow', accentColor: '#FFAA22', wingSpan: 1.88, wingFold: 0.05, hasCourierScroll: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Aurora Night Hunter', values: { colorway: 'frost_aurora', accentColor: '#00E5FF', wingSpan: 1.62, wingFold: 0.15, hasCourierScroll: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stoop Dive Owl', values: { colorway: 'tundra_barred', accentColor: '#FF9E2C', wingSpan: 1.48, wingFold: 0.48, hasCourierScroll: false, nightMode: false, scale: 0.96 } }
    },
    relatedAssets: ['arctic_fox_pup', 'tundra_reindeer_stag', 'snowy_pine_perch', 'polar_bear_cub'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, buildCreatureNeck, buildCreatureTail,
        makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        makeBackMountWingChain, buildAvianWingPlumage, makeFeatherGeo,
        makeSculptedPawOrHoof, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arctic_snow', 'tundra_barred', 'frost_aurora'], 'arctic_snow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 1.28, 1.88, 1.56);
    const wingFold = clamp(options.wingFold, 0.0, 0.55, 0.12);
    const hasCourierScroll = options.hasCourierScroll !== undefined ? Boolean(options.hasCourierScroll) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, wingFold, hasCourierScroll, nightMode, scale: S });

    const PALETTES = {
        arctic_snow: { plumage: '#EEF5FB', covert: '#C8D6E3', barred: '#3D4654', beak: '#2B313B', leather: '#5A3A22', brass: '#D4A24C', eye: '#FFAA22', glow: '#00E5FF' },
        tundra_barred: { plumage: '#F4EFE4', covert: '#B8B1A5', barred: '#4A433C', beak: '#342E2A', leather: '#6E4726', brass: '#C98F3F', eye: '#FFB830', glow: '#FF9E2C' },
        frost_aurora: { plumage: '#E4F2FC', covert: '#9BB9D4', barred: '#2B3A55', beak: '#263345', leather: '#45354B', brass: '#B8C4D0', eye: '#00E5FF', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.arctic_snow;
    const eyeHex = resolveHex(accentColor, pal.eye);
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfWingSpan = wingSpan * 0.5 * S;
    const L = strictLayout({
        S,
        len: 0.68 * S,
        halfL: 0.34 * S,
        chestRx: 0.175 * S,
        chestRy: 0.19 * S,
        neckH: 0.11 * S,
        headLen: 0.25 * S,
        craniumW: 0.24 * S,
        craniumH: 0.22 * S,
        rEye: 0.036 * S,
        wingSpan: wingSpan * S,
        humerusLen: halfWingSpan * 0.30,
        radiusLen: halfWingSpan * 0.36,
        manusLen: halfWingSpan * 0.34,
        tailLen: 0.34 * S,
        thighLen: 0.12 * S,
        tarsusLen: 0.095 * S,
        rScroll: 0.024 * S,
        scrollLen: 0.115 * S
    });

    const matPlumage = makeMat('mat_owl_plumage', 'primary_surface', {
        color: pal.plumage, roughness: 0.86, metalness: 0.0,
        microKind: 'cloth_fold', aoMode: 'warm', aoBottom: 0.78, aoTop: 1.0
    });
    const matCovert = makeMat('mat_owl_covert', 'secondary_trim', {
        color: pal.covert, roughness: 0.82, metalness: 0.02,
        microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matBarred = makeMat('mat_owl_barred', 'cloth_accent', {
        color: pal.barred, roughness: 0.76, metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matBeak = makeMat('mat_owl_beak', 'organic_skin', {
        color: pal.beak, roughness: 0.34, metalness: 0.08,
        microKind: 'horn_bone'
    });
    const matLeather = makeMat('mat_owl_leather', 'wood_natural', {
        color: pal.leather, roughness: 0.72, metalness: 0.04,
        microKind: 'leather'
    });
    const matBrass = makeMat('mat_owl_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    const matGlow = makeMat('mat_owl_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalSeal = makeCanvasDecal('decal_owl_seal', (ctx, w, h) => {
        ctx.fillStyle = '#B8323E';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F2D07A';
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.045;
        ctx.lineCap = 'round';
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            ctx.beginPath();
            ctx.moveTo(w * 0.5, h * 0.5);
            ctx.lineTo(w * 0.5 + Math.cos(a) * w * 0.24, h * 0.5 + Math.sin(a) * w * 0.24);
            ctx.stroke();
        }
    }, {
        size: 256, clipCircle: true, roughness: 0.42, metalness: 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arctic_snow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_owl_plumage) matByName.mat_owl_plumage.color.set(p.plumage);
        if (matByName.mat_owl_covert) matByName.mat_owl_covert.color.set(p.covert);
        if (matByName.mat_owl_barred) matByName.mat_owl_barred.color.set(p.barred);
        if (matByName.mat_owl_beak) matByName.mat_owl_beak.color.set(p.beak);
        if (matByName.mat_owl_leather) matByName.mat_owl_leather.color.set(p.leather);
        if (matByName.mat_owl_brass) matByName.mat_owl_brass.color.set(p.brass);
        if (matByName.mat_owl_glow) {
            matByName.mat_owl_glow.color.set(g);
            setDayEmissive(matByName.mat_owl_glow, g, 0.22);
            setNightEmissive(matByName.mat_owl_glow, g, 1.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-28, 28] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.24, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.76, 0.52, 0.025 * S, {
        dorsalRidge: 0.06, sternalKeel: 0.20, bellyFlat: 0.08
    });
    const torsoMesh = markNamedPart(makeMesh('owl_torso', torsoSpec.makeTorsoGeo(), matPlumage));
    bodyOffset.add(torsoMesh);

    const mantleRows = [
        { z: 0.14 * S, xs: [-0.08, 0, 0.08], len: 0.11 * S, w: 0.056 * S, mat: matCovert },
        { z: 0.02 * S, xs: [-0.10, -0.035, 0.035, 0.10], len: 0.12 * S, w: 0.058 * S, mat: matBarred },
        { z: -0.10 * S, xs: [-0.075, 0, 0.075], len: 0.115 * S, w: 0.054 * S, mat: matCovert }
    ];
    mantleRows.forEach((row, rIdx) => {
        row.xs.forEach((xOff, fIdx) => {
            const ang = (xOff / L.chestRx) * 0.72;
            const frame = torsoSpec.evalSurfaceFrameAt(row.z, ang, 0.004 * S);
            const fGeo = makeFeatherGeo(row.len, row.w, 0.008 * S, {
                segL: 4, ringPts: 6, droop: 0.014 * S, side: xOff >= 0 ? 'l' : 'r', style: 'avian_organic'
            });
            const fMesh = makeMesh(`owl_mantle_${rIdx}_${fIdx}`, fGeo, row.mat);
            fMesh.position.set(frame.pos[0], frame.pos[1], frame.pos[2]);
            fMesh.rotation.set(0.18 + (rand() - 0.5) * 0.04, Math.PI + ang * 0.35, -ang * 0.45);
            bodyOffset.add(fMesh);
            fGeo.dispose();
        });
    });

    const neckRes = buildCreatureNeck(torsoSpec, bodyOffset, matPlumage, {
        scale: S, zNeck: L.halfL * 0.80, embedChest: 0.05 * S, embedHead: 0.03 * S,
        neckH: L.neckH, neckFwd: 0.05 * S,
        rBase: L.chestRy * 0.62, rMid: L.chestRy * 0.54, rTip: L.chestRy * 0.48,
        craniumW: L.craniumW, craniumH: L.craniumH, boneCount: 2,
        name: 'owl_neck', pivotName: 'neck_pivot', bonePrefix: 'neck',
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    });
    markNamedPart(neckRes.neckPivot);

    for (const u of [0.28, 0.62]) {
        const throat = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.006 * S);
        const bibGeo = makeFeatherGeo(0.085 * S, 0.095 * S, 0.012 * S, { segL: 4, ringPts: 6, droop: 0.018 * S, style: 'avian_organic' });
        const bib = makeMesh(`owl_throat_bib_${Math.round(u * 100)}`, bibGeo, u < 0.5 ? matPlumage : matCovert);
        bib.position.set(throat.localPos[0], throat.localPos[1], throat.localPos[2]);
        bib.rotation.set(Math.PI * 0.48, 0, 0);
        throat.bone.add(bib);
        bibGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, neckRes.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-35, 35], y: [-110, 110], z: [-35, 35] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_offset', [0.22, 0, 0], [0, 0, 0], { isPreview: false });

    const headSpec = {
        headProfile: 'avian_raptor', headLen: L.headLen,
        craniumW: L.craniumW, craniumH: L.craniumH,
        snoutW: 0.085 * S, snoutH: 0.075 * S, snoutDrop: 0.032 * S,
        browRidge: 0.016 * S, cheekFullness: 0.14
    };
    const headMesh = markNamedPart(makeMesh('owl_head', makeCreatureHeadLoft(headSpec), matPlumage));
    headOffset.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matPlumage, primary: matPlumage, trim: matBeak, horn: matBeak
    }, {
        faceHost: headOffset, archetypeRole: 'avian_raptor',
        irisColor: eyeHex, pupilShape: 'round', eyeRadius: L.rEye,
        browFierceness: 0.35, hasArticulatedJaw: true
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const discPts = [
            evalCreatureHeadPoint(headSpec, 0.58, sgn * 18, 0.008 * S),
            evalCreatureHeadPoint(headSpec, 0.44, sgn * 62, 0.010 * S),
            evalCreatureHeadPoint(headSpec, 0.36, sgn * 108, 0.009 * S),
            evalCreatureHeadPoint(headSpec, 0.48, sgn * 146, 0.006 * S)
        ];
        const discGeo = makeTaperedTube(discPts, [0.013 * S, 0.019 * S, 0.017 * S, 0.010 * S], 10, 6, {
            profile: 'd_trim', normalHint: [sgn * 0.7, 0.1, 0.7]
        });
        headOffset.add(makeMesh(`owl_facial_disc_${tag}`, discGeo, matCovert));
        discGeo.dispose();

        const browPt = evalCreatureHeadPoint(headSpec, 0.50, sgn * 38, 0.005 * S);
        const tuftGeo = makeFeatherGeo(0.068 * S, 0.032 * S, 0.008 * S, {
            segL: 4, ringPts: 6, droop: -0.008 * S, side: tag, style: 'avian_organic'
        });
        const tuft = makeMesh(`owl_brow_tuft_${tag}`, tuftGeo, matBarred);
        tuft.position.set(browPt[0], browPt[1], browPt[2]);
        tuft.rotation.set(-0.26, Math.PI + sgn * 0.42, -sgn * 0.32);
        headOffset.add(tuft);
        tuftGeo.dispose();
    }

    for (let i = 0; i < 3; i++) {
        const deg = (i - 1) * 32;
        const nPt = evalCreatureHeadPoint(headSpec, 0.24, deg, 0.002 * S);
        const napeGeo = makeFeatherGeo(0.082 * S, 0.044 * S, 0.008 * S, { segL: 4, ringPts: 6, droop: 0.015 * S, style: 'avian_organic' });
        const nape = makeMesh(`owl_crown_plume_${i}`, napeGeo, i === 1 ? matBarred : matCovert);
        nape.position.set(nPt[0], nPt[1], nPt[2]);
        nape.rotation.set(0.32, Math.PI + (deg * Math.PI) / 360, 0);
        headOffset.add(nape);
        napeGeo.dispose();
    }

    const wingChains = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapPt = torsoSpec.evalSurfaceAt(L.halfL * 0.34, sgn * (74 * Math.PI / 180), -0.015 * S);
        const chain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body', wingType: 'avian', scale: S,
            scapulaPos: scapPt,
            humerusLength: L.humerusLen, radiusLength: L.radiusLen, manusLength: L.manusLen,
            foldAmount: wingFold
        });
        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);
        buildAvianWingPlumage(chain, {
            primary: matPlumage, covert: matCovert, tip: matBarred, frame: matCovert
        }, {
            scale: S, style: 'avian_organic',
            scapularCount: 4, secondaryCount: 7, primaryCount: 8, chordScale: 1.08
        });
        addAutoCollider([chain.elbowPivot, chain.wristPivot], {
            name: `col_owl_wing_${side}`, type: 'box', parentNode: chain.elbowPivot, layer: 'creature', pad: 0.018 * S
        });
        wingChains[side] = chain;
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matPlumage, {
        scale: S, style: 'terrestrial', name: 'owl_tail_base',
        zAttach: -L.halfL * 0.78, length: L.tailLen * 0.42, droopY: -0.015 * S,
        rBase: L.chestRx * 0.40, rMid: L.chestRx * 0.28, rTip: L.chestRx * 0.16,
        boneCount: 2, bonePrefix: 'tail',
        limitsDeg: { x: [-25, 25], y: [-20, 20], z: [-15, 15] }
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_rudder', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-20, 20] } });
    }

    const rectrixCount = 7;
    for (let i = 0; i < rectrixCount; i++) {
        const u = (i / (rectrixCount - 1)) * 2 - 1;
        const fanYaw = u * 0.44;
        const fLen = L.tailLen * (0.86 - Math.abs(u) * 0.10);
        const fGeo = makeFeatherGeo(fLen, 0.058 * S, 0.008 * S, {
            segL: 5, ringPts: 6, droop: 0.018 * S, side: u >= 0 ? 'l' : 'r', style: 'avian_organic'
        });
        const fMesh = makeMesh(`owl_tail_feather_${i}`, fGeo, i % 2 === 1 ? matBarred : matPlumage);
        fMesh.position.set(
            tailRes.caudalAnchorLocal[0] + u * 0.018 * S,
            tailRes.caudalAnchorLocal[1] + (1 - Math.abs(u)) * 0.006 * S,
            tailRes.caudalAnchorLocal[2] + 0.025 * S
        );
        fMesh.rotation.set(0.08, Math.PI + fanYaw, -u * 0.06);
        tailRes.tipBone.add(fMesh);
        fGeo.dispose();
    }
    for (let i = 0; i < 3; i++) {
        const u = i - 1;
        const covGeo = makeFeatherGeo(L.tailLen * 0.46, 0.062 * S, 0.009 * S, { segL: 4, ringPts: 6, droop: 0.012 * S, style: 'avian_organic' });
        const cov = makeMesh(`owl_tail_covert_${i}`, covGeo, matCovert);
        cov.position.set(tailRes.caudalAnchorLocal[0] + u * 0.022 * S, tailRes.caudalAnchorLocal[1] + 0.016 * S, tailRes.caudalAnchorLocal[2] + 0.04 * S);
        cov.rotation.set(0.10, Math.PI + u * 0.22, 0);
        tailRes.tipBone.add(cov);
        covGeo.dispose();
    }

    let legLOffset = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hipPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.22, sgn * (148 * Math.PI / 180), -0.02 * S);
        const legPivot = markNamedPart(mountPivotAtLocal(`leg_${side}_pivot`, bodyOffset, hipPt, {
            role: 'avian_leg', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-15, 15] }
        }));
        const legOff = makeOffsetGroup(legPivot, `leg_${side}_offset`, { rot: [0.46, 0, sgn * 0.06], pos: [0, 0, 0] });
        if (side === 'l') legLOffset = legOff;

        const thighGeo = makeLatheProfile([
            [0, 0.02 * S], [0.052 * S, 0.01 * S], [0.056 * S, -L.thighLen * 0.45],
            [0.040 * S, -L.thighLen], [0, -L.thighLen]
        ], 10);
        legOff.add(makeMesh(`owl_thigh_${side}`, thighGeo, matPlumage));
        thighGeo.dispose();

        const tarsusGeo = makeLatheProfile([
            [0, -L.thighLen + 0.015 * S], [0.030 * S, -L.thighLen + 0.01 * S],
            [0.026 * S, -L.thighLen - L.tarsusLen], [0, -L.thighLen - L.tarsusLen]
        ], 10);
        legOff.add(makeMesh(`owl_tarsus_${side}`, tarsusGeo, matCovert));
        tarsusGeo.dispose();

        const talon = makeSculptedPawOrHoof(`owl_talon_${side}`, 'reptile_talon', {
            primary: matPlumage, claw: matBeak, pad: matCovert
        }, { scale: 0.44 * S });
        talon.position.set(0, -L.thighLen - L.tarsusLen + 0.014 * S, 0.012 * S);
        talon.rotation.x = -0.22;
        legOff.add(talon);

        if (side === 'l') {
            const bandY = -L.thighLen - L.tarsusLen * 0.52;
            const bandGeo = makeLatheProfile([
                [0, bandY + 0.016 * S], [0.034 * S, bandY + 0.016 * S],
                [0.036 * S, bandY], [0.034 * S, bandY - 0.016 * S], [0, bandY - 0.016 * S]
            ], 12);
            legOff.add(makeMesh('owl_arctic_band_l', bandGeo, matBrass));
            bandGeo.dispose();

            const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0));
            const gem = makeMesh('owl_band_rune_l', gemGeo, matGlow, false);
            gem.position.set(0.034 * S, bandY, 0.010 * S);
            legOff.add(gem);

            if (hasCourierScroll) {
                const scrollGroup = makeOffsetGroup(legOff, 'owl_courier_scroll_group', { rot: [0.18, 0.25, -0.18], pos: [0.056 * S, bandY, 0.008 * S] });
                const bodyGeo = makeLatheProfile([
                    [0, -L.scrollLen * 0.5], [L.rScroll, -L.scrollLen * 0.5],
                    [L.rScroll, L.scrollLen * 0.5], [0, L.scrollLen * 0.5]
                ], 12);
                const scrollBody = makeMesh('owl_courier_scroll_body', bodyGeo, matLeather);
                scrollBody.rotation.x = Math.PI * 0.5;
                scrollGroup.add(scrollBody);
                bodyGeo.dispose();

                for (const zSign of [-1, 1]) {
                    const capGeo = makeLatheProfile([
                        [0, -0.012 * S], [L.rScroll * 1.14, -0.012 * S],
                        [L.rScroll * 1.14, 0.012 * S], [0, 0.012 * S]
                    ], 12);
                    const cap = makeMesh(`owl_courier_cap_${zSign > 0 ? 'f' : 'r'}`, capGeo, matBrass);
                    cap.rotation.x = Math.PI * 0.5;
                    cap.position.set(0, 0, zSign * (L.scrollLen * 0.46));
                    scrollGroup.add(cap);
                    capGeo.dispose();
                    if (zSign > 0) {
                        mountSurfaceDecal('owl_seal_decal', cap, decalSeal, [L.rScroll * 1.75, L.rScroll * 1.75], {
                            face: '+z', shape: 'circle', surfaceOffset: 0.0045
                        });
                    }
                }

                const claspGeo = makeTaperedTube([[-0.032 * S, 0, 0], [0, 0, 0]], [0.011 * S, 0.011 * S], 4, 6);
                scrollGroup.add(makeMesh('owl_courier_clasp', claspGeo, matBrass));
                claspGeo.dispose();
            }
        }
    }

    addSocket('head_top', headOffset, [0, L.craniumH * 0.54, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headOffset, face?.jawMouthAnchorLocal || [0, -0.02 * S, L.headLen * 0.78], [0, 0, 0], { accepts: ['vfx_breath'] });
    if (legLOffset) {
        addSocket('talon_carry_l', legLOffset, [0, -L.thighLen - L.tarsusLen - 0.018 * S, 0.018 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }
    addAutoCollider(torsoMesh, { name: 'col_owl_body', type: 'capsule', axis: 'z', parentNode: bodyOffset, layer: 'creature' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(L.wingSpan.toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            foldedWidth: Number((L.chestRx * 2.4).toFixed(4))
        }
    });
}