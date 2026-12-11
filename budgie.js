// Asset: budgie | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Budgerigar (Parakeet) with 3-stage Z-fold avian plumage,
// sculpted cere & cheek spots, stepped parakeet tail, and optional bell collar.

export const meta = {
    id: 'budgie',
    name: 'Budgie',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_companion', 'perching_bird', 'chirp_emote'],
    sceneTags: ['bird', 'budgie', 'parakeet', 'pet', 'avian', 'flyer', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_green', options: ['classic_green', 'sky_blue', 'lutino_gold', 'violet_pied'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 0.78, min: 0.62, max: 0.96, step: 0.06 },
        wingFold: { type: 'number', group: 'proportion', default: 0.16, min: 0.0, max: 0.75, step: 0.15 },
        hasBellCollar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Green Budgie', values: { colorway: 'classic_green', accentColor: '', wingSpan: 0.78, wingFold: 0.16, hasBellCollar: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Perched Baby Parakeet', values: { colorway: 'sky_blue', accentColor: '', wingSpan: 0.64, wingFold: 0.70, hasBellCollar: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Exhibition Show Budgie', values: { colorway: 'lutino_gold', accentColor: '', wingSpan: 0.94, wingFold: 0.05, hasBellCollar: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Starlight Companion', values: { colorway: 'violet_pied', accentColor: '#00E5FF', wingSpan: 0.82, wingFold: 0.22, hasBellCollar: true, nightMode: true, scale: 1.02 } },
        alt_silhouette: { label: 'Outback Glider', values: { colorway: 'sky_blue', accentColor: '#FF9E2C', wingSpan: 0.88, wingFold: 0.0, hasBellCollar: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cockatiel_crest', 'wooden_bird_perch', 'brass_birdcage', 'millet_seed_treat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, makeOffsetGroup, makeGroup,
        createCreatureTorsoSpec, buildCreatureNeck, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        makeBackMountWingChain, buildAvianWingPlumage, makeFeatherGeo, buildCreatureTail,
        makeTaperedTube, makeCurvedPatch, makeLatheProfile, makeRoundedBox, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_green', 'sky_blue', 'lutino_gold', 'violet_pied'], 'classic_green');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 0.62, 0.96, 0.78);
    const wingFold = clamp(options.wingFold, 0.0, 0.75, 0.16);
    const hasBellCollar = options.hasBellCollar !== undefined ? Boolean(options.hasBellCollar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, wingFold, hasBellCollar, nightMode, scale: S });

    const PALETTES = {
        classic_green: {
            primary: '#58B847', belly: '#7ED957', face: '#FFD84D', covert: '#2E7D32',
            wingTip: '#263829', tail: '#2B5EA8', cheek: '#3A5BD9', cere: '#3D8BFF',
            beak: '#E6B86A', foot: '#C8A7A2', collar: '#C93B4B', glow: '#FF9E2C'
        },
        sky_blue: {
            primary: '#4AA8E8', belly: '#84CCF7', face: '#F5F8FC', covert: '#2A6396',
            wingTip: '#243447', tail: '#1F4185', cheek: '#2E4EC7', cere: '#2B72E8',
            beak: '#E2BA78', foot: '#B8A8B5', collar: '#D4A24C', glow: '#00E5FF'
        },
        lutino_gold: {
            primary: '#F6C644', belly: '#FFE382', face: '#FFF6D6', covert: '#E09A2E',
            wingTip: '#F2DC9B', tail: '#FFF3C4', cheek: '#F49D78', cere: '#F09CB0',
            beak: '#E8A858', foot: '#DFB1A8', collar: '#2F6FD6', glow: '#FFBE3B'
        },
        violet_pied: {
            primary: '#6E5DC6', belly: '#9E8FE8', face: '#FFF0B5', covert: '#473694',
            wingTip: '#2C254A', tail: '#334099', cheek: '#3F51B5', cere: '#8E7CE6',
            beak: '#DFB06A', foot: '#BFA9B8', collar: '#3B8C5A', glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_green;
    const glowHex = resolveHex(accentColor, pal.glow);
    const wingScale = wingSpan / 0.78;

    const L = strictLayout({
        S,
        bodyLen: 0.64 * S,
        halfL: 0.32 * S,
        chestRx: 0.165 * S,
        chestRy: 0.185 * S,
        headLen: 0.29 * S,
        craniumW: 0.23 * S,
        craniumH: 0.23 * S,
        humerusLen: 0.20 * wingScale * S,
        radiusLen: 0.24 * wingScale * S,
        manusLen: 0.26 * wingScale * S,
        wingSpan: wingSpan * S,
        foldedWidth: (0.36 + 0.12 * (1 - wingFold)) * S,
        tailLen: 0.56 * S,
        hasBellCollar
    });

    const matPrimary = makeMat('mat_budgie_primary', 'organic_skin', { color: pal.primary, roughness: 0.44, metalness: 0.04 });
    const matBelly = makeMat('mat_budgie_belly', 'organic_skin', { color: pal.belly, roughness: 0.46, metalness: 0.02 });
    const matFace = makeMat('mat_budgie_face', 'organic_skin', { color: pal.face, roughness: 0.42, metalness: 0.03 });
    const matCovert = makeMat('mat_budgie_covert', 'secondary_trim', { color: pal.covert, roughness: 0.52, metalness: 0.04, microKind: 'cloth_fold' });
    const matWingTip = makeMat('mat_budgie_wing_tip', 'cloth_accent', { color: pal.wingTip, roughness: 0.56, metalness: 0.02 });
    const matTail = makeMat('mat_budgie_tail', 'secondary_trim', { color: pal.tail, roughness: 0.46, metalness: 0.06 });
    const matCheek = makeMat('mat_budgie_cheek', 'secondary_trim', { color: pal.cheek, roughness: 0.38, metalness: 0.05 });
    const matCere = makeMat('mat_budgie_cere', 'organic_skin', { color: pal.cere, roughness: 0.34, metalness: 0.04 });
    const matBeak = makeMat('mat_budgie_beak', 'organic_skin', { color: pal.beak, roughness: 0.22, metalness: 0.08, microKind: 'horn_bone' });
    const matSpot = makeMat('mat_budgie_spot', 'secondary_trim', { color: '#1E232B', roughness: 0.14, metalness: 0.12 });
    const matFoot = makeMat('mat_budgie_foot', 'organic_skin', { color: pal.foot, roughness: 0.62, metalness: 0.02, microKind: 'scales' });
    const matCollar = makeMat('mat_budgie_collar', 'cloth_accent', { color: pal.collar, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_budgie_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_budgie_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const decalMantleMat = makeCanvasDecal('budgie_mantle_barring', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(28, 34, 40, 0.78)';
        ctx.lineCap = 'round';
        for (let row = 0; row < 7; row++) {
            const y = h * (0.14 + row * 0.118);
            const span = w * (0.34 + Math.sin((row / 6) * Math.PI) * 0.36);
            ctx.lineWidth = Math.max(4, h * 0.032);
            ctx.beginPath();
            const segs = 6;
            for (let i = 0; i <= segs; i++) {
                const u = i / segs;
                const x = w * 0.5 - span * 0.5 + u * span;
                const wave = Math.sin(u * Math.PI * 3) * (h * 0.018);
                if (i === 0) ctx.moveTo(x, y + wave);
                else ctx.lineTo(x, y + wave);
            }
            ctx.stroke();
        }
    }, { width: 256, height: 256, roughness: 0.52, metalness: 0.02, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_green;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_budgie_primary) matByName.mat_budgie_primary.color.set(p.primary);
        if (matByName.mat_budgie_belly) matByName.mat_budgie_belly.color.set(p.belly);
        if (matByName.mat_budgie_face) matByName.mat_budgie_face.color.set(p.face);
        if (matByName.mat_budgie_covert) matByName.mat_budgie_covert.color.set(p.covert);
        if (matByName.mat_budgie_wing_tip) matByName.mat_budgie_wing_tip.color.set(p.wingTip);
        if (matByName.mat_budgie_tail) matByName.mat_budgie_tail.color.set(p.tail);
        if (matByName.mat_budgie_cheek) matByName.mat_budgie_cheek.color.set(p.cheek);
        if (matByName.mat_budgie_cere) matByName.mat_budgie_cere.color.set(p.cere);
        if (matByName.mat_budgie_beak) matByName.mat_budgie_beak.color.set(p.beak);
        if (matByName.mat_budgie_foot) matByName.mat_budgie_foot.color.set(p.foot);
        if (matByName.mat_budgie_collar) matByName.mat_budgie_collar.color.set(p.collar);
        if (matByName.mat_budgie_glow) {
            matByName.mat_budgie_glow.color.set(g);
            setDayEmissive(matByName.mat_budgie_glow, g, 0.35);
            setNightEmissive(matByName.mat_budgie_glow, g, 1.65);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-25, 25] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.24, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.chestRx, L.chestRy, 0.75, 0.54, 0.024 * S, {
        dorsalRidge: 0.06, sternalKeel: 0.20, bellyFlat: 0.05
    });
    const torsoMesh = markNamedPart(makeMesh('budgie_torso', torsoSpec.makeTorsoGeo(), matPrimary));
    bodyOffset.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0.02 * S);
    const breastGeo = makeCurvedPatch(sMid.rx * 1.32, L.bodyLen * 0.58, 0.012 * S, 1 / (sMid.rx * 1.02), 0, { oval: 0.90 });
    const breastMesh = makeMesh('budgie_breast_plume', breastGeo, matBelly);
    breastMesh.rotation.x = Math.PI * 0.5;
    breastMesh.position.set(0, sMid.botY + 0.008 * S, 0.03 * S);
    bodyOffset.add(breastMesh);
    breastGeo.dispose();

    const rumpGeo = makeCurvedPatch(sMid.rx * 0.88, L.bodyLen * 0.30, 0.009 * S, 1 / (sMid.rx * 1.15), 0, { oval: 0.85 });
    const rumpMesh = makeMesh('budgie_rump_patch', rumpGeo, matBelly);
    rumpMesh.rotation.x = -Math.PI * 0.5;
    rumpMesh.position.set(0, torsoSpec.evalAtZ(-L.halfL * 0.42).topY - 0.004 * S, -L.halfL * 0.42);
    bodyOffset.add(rumpMesh);
    rumpGeo.dispose();

    mountSurfaceDecal('budgie_mantle_decal', torsoMesh, decalMantleMat, [L.chestRx * 1.25, L.bodyLen * 0.46], {
        face: '+y', surfaceOffset: 0.0045 * S, offsetUV: [0, -0.02 * S], conformToSurface: 'auto', parent: bodyOffset
    });

    const neckRes = buildCreatureNeck(torsoSpec, bodyOffset, matFace, {
        scale: S, zNeck: L.halfL * 0.80, embedChest: 0.04 * S, embedHead: 0.03 * S,
        neckH: 0.13 * S, neckFwd: 0.07 * S,
        rBase: L.chestRy * 0.56, rMid: L.chestRy * 0.46, rTip: L.chestRy * 0.40,
        aspect: 1.04, craniumW: L.craniumW, craniumH: L.craniumH, boneCount: 3, name: 'budgie_neck'
    });
    if (neckRes) markNamedPart(neckRes.neckPivot);

    const headParent = neckRes ? neckRes.tipBone : bodyOffset;
    const headAnchor = neckRes ? neckRes.headAnchorLocal : [0, 0.14 * S, L.halfL * 0.88];
    const headPivot = markNamedPart(makeBonePivot('head_pivot', headParent, headAnchor, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 28], y: [-45, 45], z: [-22, 22] }
    }));

    const headSpec = {
        headProfile: 'avian_raptor', headLen: L.headLen,
        craniumW: L.craniumW, craniumH: L.craniumH,
        snoutW: 0.105 * S, snoutH: 0.105 * S, snoutDrop: 0.032 * S,
        browRidge: 0.012 * S, cheekFullness: 0.24
    };
    const headMesh = markNamedPart(makeMesh('budgie_head', makeCreatureHeadLoft(headSpec), matFace));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matFace, primary: matFace, trim: matBeak, horn: matBeak, trimDark: matSpot
    }, {
        archetypeRole: 'avian_raptor', irisColor: '#1B1F2A', pupilShape: 'round', eyeRadius: 0.042 * S
    });

    const cerePos = evalCreatureHeadPoint(headSpec, 0.72, 0, -0.004 * S);
    const cereGeo = makeRoundedBox(0.068 * S, 0.038 * S, 0.036 * S, 0.016 * S, 8, 2.3);
    const cereMesh = markNamedPart(makeMesh('budgie_cere', cereGeo, matCere));
    cereMesh.position.set(cerePos[0], cerePos[1] + 0.006 * S, cerePos[2] + 0.008 * S);
    cereMesh.rotation.x = 0.22;
    headPivot.add(cereMesh);
    cereGeo.dispose();

    for (const sgn of [-1, 1]) {
        const narisGeo = new THREE.SphereGeometry(0.0065 * S, 6, 6);
        const naris = makeMesh(`budgie_naris_${sgn > 0 ? 'l' : 'r'}`, narisGeo, matSpot, false);
        naris.position.set(cerePos[0] + sgn * 0.015 * S, cerePos[1] + 0.010 * S, cerePos[2] + 0.022 * S);
        headPivot.add(naris);
        narisGeo.dispose();
    }

    const beakBase = evalCreatureHeadPoint(headSpec, 0.80, 0, -0.010 * S);
    const beakHookGeo = makeTaperedTube([
        [0, 0.004 * S, -0.012 * S],
        [0, -0.006 * S, 0.026 * S],
        [0, -0.034 * S, 0.044 * S],
        [0, -0.062 * S, 0.034 * S]
    ], [0.032 * S, 0.026 * S, 0.015 * S, 0.004 * S], 10, 8, { normalHint: [0, 1, 0], aspect: 1.15 });
    const beakHook = markNamedPart(makeMesh('budgie_beak_hook', beakHookGeo, matBeak));
    beakHook.position.set(beakBase[0], beakBase[1] - 0.012 * S, beakBase[2] + 0.006 * S);
    headPivot.add(beakHook);
    beakHookGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheekPos = evalCreatureHeadPoint(headSpec, 0.50, sgn * 72, -0.003 * S);
        const cheekGeo = makeRoundedBox(0.016 * S, 0.042 * S, 0.056 * S, 0.007 * S, 6, 2.3);
        const cheekPatch = makeMesh(`budgie_cheek_patch_${tag}`, cheekGeo, matCheek);
        cheekPatch.position.set(cheekPos[0], cheekPos[1] - 0.018 * S, cheekPos[2]);
        cheekPatch.rotation.y = sgn * 0.36;
        cheekPatch.rotation.z = sgn * -0.18;
        headPivot.add(cheekPatch);
        cheekGeo.dispose();

        for (let i = 0; i < 3; i++) {
            const spotAz = sgn * (22 + i * 16);
            const spotPos = evalCreatureHeadPoint(headSpec, 0.46 + i * 0.03, spotAz, -0.002 * S);
            const spotGeo = new THREE.SphereGeometry(0.0105 * S, 8, 6);
            const spot = makeMesh(`budgie_throat_spot_${tag}${i + 1}`, spotGeo, matSpot, false);
            spot.scale.set(1.0, 1.15, 0.65);
            spot.position.set(spotPos[0], spotPos[1] - 0.056 * S, spotPos[2] + 0.010 * S);
            headPivot.add(spot);
            spotGeo.dispose();
        }
    }

    const crownMainPos = evalCreatureHeadPoint(headSpec, 0.34, 14, -0.008 * S);
    const tuftMainGeo = makeTaperedTube([
        [0, -0.010 * S, 0],
        [0.014 * S, 0.036 * S, -0.014 * S],
        [0.024 * S, 0.058 * S, -0.038 * S]
    ], [0.022 * S, 0.016 * S, 0.005 * S], 8, 6);
    const tuftMain = makeMesh('budgie_crown_tuft_main', tuftMainGeo, matFace);
    tuftMain.position.set(crownMainPos[0], crownMainPos[1], crownMainPos[2]);
    headPivot.add(tuftMain);
    tuftMainGeo.dispose();

    const crownSidePos = evalCreatureHeadPoint(headSpec, 0.30, -16, -0.008 * S);
    const tuftSideGeo = makeTaperedTube([
        [0, -0.010 * S, 0],
        [-0.010 * S, 0.026 * S, -0.018 * S],
        [-0.016 * S, 0.042 * S, -0.036 * S]
    ], [0.017 * S, 0.012 * S, 0.004 * S], 8, 6);
    const tuftSide = makeMesh('budgie_crown_tuft_side', tuftSideGeo, matPrimary);
    tuftSide.position.set(crownSidePos[0], crownSidePos[1], crownSidePos[2]);
    headPivot.add(tuftSide);
    tuftSideGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const uBar = 0.14 + i * 0.08;
        const pL = evalCreatureHeadPoint(headSpec, uBar, 58, 0.003 * S);
        const pC = evalCreatureHeadPoint(headSpec, uBar - 0.02, 0, 0.004 * S);
        const pR = evalCreatureHeadPoint(headSpec, uBar, -58, 0.003 * S);
        const barGeo = makeTaperedTube([pL, [pC[0], pC[1] + 0.002 * S, pC[2] - 0.008 * S], pR], [0.005 * S, 0.0065 * S, 0.005 * S], 10, 6);
        headPivot.add(makeMesh(`budgie_nape_bar_${i + 1}`, barGeo, matSpot, false));
        barGeo.dispose();
    }

    const wingChains = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const chain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body',
            wingType: 'avian',
            scale: S,
            scapulaPos: [sgn * L.chestRx * 0.78, L.chestRy * 0.42, L.halfL * 0.30],
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount: wingFold
        });
        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);
        buildAvianWingPlumage(chain, {
            primary: matPrimary,
            covert: matCovert,
            tip: matWingTip,
            frame: matCovert
        }, {
            scale: S,
            style: 'avian_organic',
            scapularCount: 4,
            secondaryCount: 7,
            primaryCount: 8,
            chordScale: 0.94
        });
        wingChains[side] = chain;
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matPrimary, {
        scale: S, style: 'terrestrial', name: 'budgie_tail',
        length: L.tailLen * 0.56, rBase: 0.056 * S, rMid: 0.032 * S, rTip: 0.015 * S,
        droopY: -0.04 * S, boneCount: 3, bonePrefix: 'tail'
    });
    if (tailRes) {
        markNamedPart(tailRes.tailPivot);
        for (const b of tailRes.bones) {
            registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-30, 30] } });
        }
        const tailSpecs = [
            { name: 'budgie_rectrix_center', len: L.tailLen * 0.62, w: 0.044 * S, yaw: 0, pitch: -0.04, yOff: 0.004 * S, mat: matTail },
            { name: 'budgie_rectrix_l1', len: L.tailLen * 0.50, w: 0.040 * S, yaw: 0.14, pitch: -0.02, yOff: 0.001 * S, mat: matTail },
            { name: 'budgie_rectrix_r1', len: L.tailLen * 0.50, w: 0.040 * S, yaw: -0.14, pitch: -0.02, yOff: 0.001 * S, mat: matTail },
            { name: 'budgie_rectrix_l2', len: L.tailLen * 0.36, w: 0.036 * S, yaw: 0.28, pitch: 0.0, yOff: -0.002 * S, mat: matPrimary },
            { name: 'budgie_rectrix_r2', len: L.tailLen * 0.36, w: 0.036 * S, yaw: -0.28, pitch: 0.0, yOff: -0.002 * S, mat: matPrimary }
        ];
        for (const ts of tailSpecs) {
            const fGeo = makeFeatherGeo(ts.len, ts.w, 0.008 * S, { style: 'avian_organic', droop: 0.035 * S, tipSharpness: 0.72 });
            const fMesh = makeMesh(ts.name, fGeo, ts.mat);
            fMesh.position.set(0, ts.yOff, 0.024 * S);
            fMesh.rotation.set(ts.pitch, Math.PI + ts.yaw, 0);
            tailRes.tipBone.add(fMesh);
            fGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const legPivot = markNamedPart(makeBonePivot(`leg_${side}_pivot`, bodyOffset, [sgn * L.chestRx * 0.42, -L.chestRy * 0.62, -L.halfL * 0.05], {
            role: 'avian_leg', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-40, 35], z: [-15, 15] }
        }));
        const legOff = makeOffsetGroup(legPivot, `leg_${side}_offset`, { rot: [0.32, 0, sgn * 0.06], pos: [0, 0, 0] });

        const drumGeo = makeLatheProfile([
            [0, 0.028 * S], [0.036 * S, 0.018 * S], [0.040 * S, -0.015 * S], [0.024 * S, -0.056 * S], [0, -0.062 * S]
        ], 10);
        legOff.add(makeMesh(`budgie_thigh_${side}`, drumGeo, matBelly));
        drumGeo.dispose();

        const tarsusGeo = makeTaperedTube([
            [0, -0.044 * S, 0],
            [0, -0.095 * S, -0.012 * S],
            [0, -0.132 * S, 0.006 * S]
        ], [0.014 * S, 0.011 * S, 0.012 * S], 8, 8);
        legOff.add(makeMesh(`budgie_tarsus_${side}`, tarsusGeo, matFoot));
        tarsusGeo.dispose();

        if (side === 'l') {
            const bandGeo = makeLatheProfile([
                [0.013 * S, 0.014 * S], [0.018 * S, 0.014 * S], [0.019 * S, 0], [0.018 * S, -0.014 * S], [0.013 * S, -0.014 * S]
            ], 12);
            const band = markNamedPart(makeMesh('budgie_leg_band_l', bandGeo, matBrass));
            band.position.set(0, -0.094 * S, -0.008 * S);
            legOff.add(band);
            bandGeo.dispose();
        }

        const footGroup = makeGroup(`budgie_foot_${side}`);
        footGroup.position.set(0, -0.130 * S, 0.006 * S);
        legOff.add(footGroup);
        const toeDefs = [
            { tag: 'f1', dirX: -0.014 * S, dirZ: 0.052 * S },
            { tag: 'f2', dirX: 0.016 * S, dirZ: 0.056 * S },
            { tag: 'b1', dirX: -0.012 * S, dirZ: -0.042 * S },
            { tag: 'b2', dirX: 0.014 * S, dirZ: -0.038 * S }
        ];
        for (const td of toeDefs) {
            const toeGeo = makeTaperedTube([
                [0, 0.004 * S, 0],
                [td.dirX * 0.6, -0.014 * S, td.dirZ * 0.6],
                [td.dirX, -0.032 * S, td.dirZ]
            ], [0.0085 * S, 0.007 * S, 0.0045 * S], 6, 6);
            footGroup.add(makeMesh(`budgie_toe_${side}_${td.tag}`, toeGeo, matFoot, false));
            toeGeo.dispose();

            const clawGeo = makeTaperedTube([
                [td.dirX, -0.030 * S, td.dirZ],
                [td.dirX * 1.12, -0.044 * S, td.dirZ * 1.10]
            ], [0.0045 * S, 0.0016 * S], 5, 5);
            footGroup.add(makeMesh(`budgie_claw_${side}_${td.tag}`, clawGeo, matSpot, false));
            clawGeo.dispose();
        }
    }

    if (hasBellCollar && neckRes) {
        const collarSample = neckRes.evalNeckAt(0.28, 0);
        const collarHost = collarSample.bone;
        const rCollar = collarSample.radius + 0.016 * S;
        const ringPts = [];
        for (let i = 0; i < 16; i++) {
            const ang = (i / 16) * Math.PI * 2;
            ringPts.push([
                collarSample.localPos[0] + Math.sin(ang) * rCollar,
                collarSample.localPos[1] - 0.008 * S,
                collarSample.localPos[2] + Math.cos(ang) * rCollar * 1.06
            ]);
        }
        const collarGeo = makeTaperedTube(ringPts, 0.014 * S, 16, 8, { closed: true, profile: 'strap', aspect: 1.45 });
        collarHost.add(markNamedPart(makeMesh('budgie_collar_band', collarGeo, matCollar)));
        collarGeo.dispose();

        const claspGeo = makeRoundedBox(0.022 * S, 0.026 * S, 0.018 * S, 0.005 * S, 6);
        const clasp = makeMesh('budgie_collar_clasp', claspGeo, matBrass);
        clasp.position.set(collarSample.localPos[0] - rCollar * 0.86, collarSample.localPos[1] - 0.008 * S, collarSample.localPos[2] + rCollar * 0.52);
        clasp.rotation.y = -0.95;
        collarHost.add(clasp);
        claspGeo.dispose();

        const bellGroup = makeGroup('budgie_bell_group');
        bellGroup.position.set(collarSample.localPos[0] + 0.016 * S, collarSample.localPos[1] - 0.032 * S, collarSample.localPos[2] + rCollar * 1.08);
        collarHost.add(bellGroup);

        const loopGeo = new THREE.TorusGeometry(0.010 * S, 0.003 * S, 6, 10);
        const loop = makeMesh('budgie_bell_loop', loopGeo, matBrass, false);
        loop.position.set(0, 0.016 * S, 0);
        bellGroup.add(loop);
        loopGeo.dispose();

        const bellGeo = new THREE.SphereGeometry(0.024 * S, 12, 10);
        bellGroup.add(markNamedPart(makeMesh('budgie_jingle_bell', bellGeo, matBrass)));
        bellGeo.dispose();

        const charmGeo = makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0));
        const charm = markNamedPart(makeMesh('budgie_star_charm', charmGeo, matGlow, false));
        charm.position.set(0.024 * S, -0.004 * S, 0.008 * S);
        charm.rotation.z = 0.35;
        bellGroup.add(charm);
        charmGeo.dispose();
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.54, L.headLen * 0.14], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.02 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('back_saddle', bodyOffset, [0, L.chestRy * 0.94, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(torsoMesh, { name: 'col_budgie_torso', type: 'capsule', axis: 'z', parentNode: bodyOffset, layer: 'creature' });
    addAutoCollider(headMesh, { name: 'col_budgie_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });
    for (const side of ['l', 'r']) {
        addAutoCollider(wingChains[side].elbowHost, {
            name: `col_budgie_wing_${side}`, type: 'box', parentNode: wingChains[side].elbowPivot, layer: 'creature'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(L.wingSpan.toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            foldedWidth: Number(L.foldedWidth.toFixed(4)),
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}