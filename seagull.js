// Asset: seagull | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Coastal Seagull — Teardrop keel torso, 3-stage Z-fold avian plumage wings, tucked webbed feet, optional harbor accessories.

export const meta = {
    id: 'seagull',
    name: 'Coastal Seagull',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'coastal_ambient'],
    sceneTags: ['seagull', 'bird', 'avian', 'coastal', 'harbor', 'flyer', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'harbor_classic', options: ['harbor_classic', 'arctic_gull', 'sunset_albatross'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 1.48, min: 1.18, max: 1.82, step: 0.08 },
        wingFold: { type: 'number', group: 'proportion', default: 0.08, min: 0.0, max: 0.75, step: 0.05 },
        accessoryStyle: { type: 'select', group: 'structure', default: 'none', options: ['none', 'harbor_scarf', 'sailor_cap'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Coastal Seagull', values: { colorway: 'harbor_classic', accentColor: '', wingSpan: 1.48, wingFold: 0.08, accessoryStyle: 'none', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Perched Harbor Gull', values: { colorway: 'arctic_gull', accentColor: '', wingSpan: 1.18, wingFold: 0.65, accessoryStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Soaring Albatross', values: { colorway: 'sunset_albatross', accentColor: '', wingSpan: 1.82, wingFold: 0.0, accessoryStyle: 'harbor_scarf', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Lighthouse Beacon Gull', values: { colorway: 'harbor_classic', accentColor: '#FF9E2C', wingSpan: 1.56, wingFold: 0.15, accessoryStyle: 'harbor_scarf', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Captain Gull', values: { colorway: 'harbor_classic', accentColor: '#2F6FD6', wingSpan: 1.42, wingFold: 0.30, accessoryStyle: 'sailor_cap', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['coastal_pelican', 'harbor_buoy_lantern', 'wooden_pier_bollard', 'cozy_fishing_skiff'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, buildCreatureNeck, buildCreatureTail,
        makeCreatureHeadLoft, buildCreatureFacialFeatures, evalCreatureHeadPoint,
        makeBackMountWingChain, buildAvianWingPlumage, makeFeatherGeo,
        makeCurvedPatch, makeTaperedTube, makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeFaceted,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['harbor_classic', 'arctic_gull', 'sunset_albatross'], 'harbor_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpanOpt = clamp(options.wingSpan, 1.18, 1.82, 1.48);
    const wingFold = clamp(options.wingFold, 0.0, 0.75, 0.08);
    const accessoryStyle = pick(options.accessoryStyle, ['none', 'harbor_scarf', 'sailor_cap'], 'none');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan: wingSpanOpt, wingFold, accessoryStyle, nightMode, scale: S });

    const PALETTES = {
        harbor_classic: { white: '#F5F7FA', mantle: '#8A98A8', tip: '#2C333D', beak: '#F0B429', spot: '#D64545', cloth: '#2F6FD6', glow: '#FF9E2C' },
        arctic_gull: { white: '#F7FBFF', mantle: '#B5C6D6', tip: '#4A5868', beak: '#E6A832', spot: '#D95B43', cloth: '#3B8C5A', glow: '#00E5FF' },
        sunset_albatross: { white: '#FFF6E8', mantle: '#6E7A8A', tip: '#242A33', beak: '#E88F38', spot: '#C93B4B', cloth: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.harbor_classic;
    const clothHex = resolveHex(accentColor, pal.cloth);
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfWingSpan = (wingSpanOpt * 0.5) * S;
    const wingReach = Math.max(0.42 * S, halfWingSpan - 0.10 * S);
    const L = strictLayout({
        S,
        len: 0.64 * S,
        halfL: 0.32 * S,
        chestRx: 0.135 * S,
        chestRy: 0.155 * S,
        headLen: 0.24 * S,
        craniumW: 0.145 * S,
        craniumH: 0.138 * S,
        wingSpan: wingSpanOpt * S,
        humerusLen: wingReach * 0.32,
        radiusLen: wingReach * 0.36,
        manusLen: wingReach * 0.32,
        tailLen: 0.34 * S,
        foldedWidth: (0.30 + (1 - wingFold) * (wingSpanOpt - 0.30)) * S
    });

    const matWhite = makeMat('mat_gull_white', 'organic_skin', { color: pal.white, roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold' });
    const matMantle = makeMat('mat_gull_mantle', 'primary_surface', { color: pal.mantle, roughness: 0.54, metalness: 0.04, microKind: 'cloth_fold' });
    const matTip = makeMat('mat_gull_tip', 'secondary_trim', { color: pal.tip, roughness: 0.46, metalness: 0.06, microKind: 'cloth_fold' });
    const matBeak = makeMat('mat_gull_beak', 'organic_skin', { color: pal.beak, roughness: 0.34, metalness: 0.05, microKind: 'horn_bone' });
    const matSpot = makeMat('mat_gull_spot', 'cloth_accent', { color: pal.spot, roughness: 0.32, metalness: 0.04 });
    const matCloth = makeMat('mat_gull_cloth', 'cloth_accent', { color: clothHex, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_gull_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_gull_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.harbor_classic;
        const cHex = rHex(applied.accentColor, p.cloth);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gull_white) matByName.mat_gull_white.color.set(p.white);
        if (matByName.mat_gull_mantle) matByName.mat_gull_mantle.color.set(p.mantle);
        if (matByName.mat_gull_tip) matByName.mat_gull_tip.color.set(p.tip);
        if (matByName.mat_gull_beak) matByName.mat_gull_beak.color.set(p.beak);
        if (matByName.mat_gull_spot) matByName.mat_gull_spot.color.set(p.spot);
        if (matByName.mat_gull_cloth) matByName.mat_gull_cloth.color.set(cHex);
        if (matByName.mat_gull_glow) {
            matByName.mat_gull_glow.color.set(gHex);
            setDayEmissive(matByName.mat_gull_glow, gHex, 0.25);
            setNightEmissive(matByName.mat_gull_glow, gHex, 1.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-30, 30] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.22, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.74, 0.54, 0.025 * S, {
        dorsalRidge: 0.08, sternalKeel: 0.18
    });
    const torsoMesh = markNamedPart(makeMesh('seagull_torso', torsoSpec.makeTorsoGeo(), matWhite));
    bodyOffset.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0.02 * S);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.36);

    const mantleMesh = makeMesh(
        'seagull_dorsal_mantle',
        makeCurvedPatch(sMid.rx * 1.62, L.len * 0.56, 0.012 * S, 1 / (sMid.rx * 0.92), 0.25, { oval: 0.88 }),
        matMantle
    );
    mantleMesh.rotation.x = -Math.PI * 0.5;
    mantleMesh.position.set(0, sMid.topY - 0.005 * S, -0.02 * S);
    bodyOffset.add(mantleMesh);

    const breastKeel = makeMesh(
        'seagull_breast_plume',
        makeCurvedPatch(sMid.rx * 1.18, L.len * 0.44, 0.010 * S, 1 / (sMid.rx * 1.05), 0.18, { oval: 0.90 }),
        matWhite
    );
    breastKeel.rotation.x = Math.PI * 0.5;
    breastKeel.position.set(0, sMid.botY + 0.006 * S, 0.04 * S);
    bodyOffset.add(breastKeel);

    const neckRes = buildCreatureNeck(torsoSpec, bodyOffset, matWhite, {
        scale: S, zNeck: L.halfL * 0.80, embedChest: 0.045 * S, embedHead: 0.024 * S,
        neckH: 0.145 * S, neckFwd: 0.095 * S,
        rBase: L.chestRy * 0.52, rMid: 0.066 * S, rTip: 0.056 * S,
        craniumW: L.craniumW, craniumH: L.craniumH,
        boneCount: 3, name: 'seagull_neck', pivotName: 'neck_pivot', bonePrefix: 'neck'
    });
    markNamedPart(neckRes.neckPivot);

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, neckRes.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));
    const headSpec = {
        headProfile: 'avian_raptor', headLen: L.headLen,
        craniumW: L.craniumW, craniumH: L.craniumH,
        snoutW: 0.056 * S, snoutH: 0.052 * S, snoutDrop: 0.014 * S
    };
    const headMesh = markNamedPart(makeMesh('seagull_head', makeCreatureHeadLoft(headSpec), matWhite));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matWhite, primary: matWhite, trim: matBeak, horn: matBeak
    }, { archetypeRole: 'avian_raptor', irisColor: '#F5C542', pupilShape: 'round' });

    const beakUpper = makeMesh(
        'seagull_beak_upper',
        makeTaperedTube([[0, 0.002 * S, L.headLen * 0.52], [0, -0.004 * S, L.headLen * 0.88], [0, -0.022 * S, L.headLen * 1.06]], [0.026 * S, 0.018 * S, 0.005 * S], 10, 8, { profile: 'd_trim', normalHint: [0, 1, 0] }),
        matBeak
    );
    headPivot.add(beakUpper);

    const beakLower = makeMesh(
        'seagull_beak_lower',
        makeTaperedTube([[0, -0.014 * S, L.headLen * 0.50], [0, -0.020 * S, L.headLen * 0.84], [0, -0.024 * S, L.headLen * 0.98]], [0.021 * S, 0.015 * S, 0.005 * S], 8, 7),
        matBeak
    );
    (face?.jawHost || headPivot).add(beakLower);

    const gonysSpot = makeMesh('seagull_beak_gonys_spot', makeRoundedBox(0.026 * S, 0.016 * S, 0.024 * S, 0.006 * S, 2), matSpot);
    gonysSpot.position.set(0, -0.020 * S, L.headLen * 0.83);
    (face?.jawHost || headPivot).add(gonysSpot);

    const crownPt = evalCreatureHeadPoint(headSpec, 0.22, 12, -0.006 * S);
    for (let i = 0; i < 3; i++) {
        const tuft = makeMesh(
            `seagull_crown_tuft_${i}`,
            makeFeatherGeo((0.056 - i * 0.009) * S, 0.016 * S, 0.005 * S, { droop: 0.14, curveX: 0.08 * (i - 0.5), side: 'l' }),
            matWhite
        );
        tuft.position.set(crownPt[0] + (i - 0.6) * 0.010 * S, crownPt[1] - i * 0.003 * S, crownPt[2] - i * 0.010 * S);
        tuft.rotation.set(0.32 - i * 0.08, Math.PI + (i - 0.5) * 0.14, 0.06);
        headPivot.add(tuft);
    }

    if (accessoryStyle === 'sailor_cap') {
        const capHost = makeOffsetGroup(headPivot, 'seagull_sailor_cap_offset', { rot: [-0.14, 0.08, 0.18], pos: [0.012 * S, L.craniumH * 0.44, 0.022 * S] });
        const capCrown = makeMesh(
            'seagull_cap_crown',
            makeLatheProfile([[0, 0], [0.056 * S, 0], [0.062 * S, 0.022 * S], [0.072 * S, 0.044 * S], [0.048 * S, 0.058 * S], [0, 0.062 * S]], 16),
            matWhite
        );
        capHost.add(capCrown);
        const capBand = makeMesh(
            'seagull_cap_band',
            makeLatheProfile([[0, 0], [0.059 * S, 0], [0.061 * S, 0.018 * S], [0, 0.018 * S]], 16),
            matCloth
        );
        capBand.position.y = 0.002 * S;
        capHost.add(capBand);
        const capBrim = makeMesh('seagull_cap_brim', makeRoundedBox(0.086 * S, 0.010 * S, 0.052 * S, 0.004 * S, 2), matTip);
        capBrim.position.set(0, 0.006 * S, 0.046 * S);
        capBrim.rotation.x = 0.14;
        capHost.add(capBrim);
        const capBadge = makeMesh('seagull_cap_anchor_pin', makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)), matBrass);
        capBadge.position.set(0, 0.026 * S, 0.060 * S);
        capHost.add(capBadge);
        const capGem = makeMesh('seagull_cap_beacon_gem', makeFaceted(new THREE.OctahedronGeometry(0.007 * S, 0)), matGlow, false);
        capGem.position.set(0, 0.026 * S, 0.069 * S);
        capHost.add(capGem);
    }

    if (accessoryStyle === 'harbor_scarf') {
        const scarfAnchor = neckRes.evalNeckAt(0.32, 0);
        const scarfCollar = makeMesh(
            'seagull_harbor_scarf_collar',
            makeLatheProfile([[0, -0.026 * S], [0.082 * S, -0.026 * S], [0.088 * S, 0], [0.080 * S, 0.026 * S], [0, 0.026 * S]], 16),
            matCloth
        );
        scarfCollar.position.set(scarfAnchor.localPos[0], scarfAnchor.localPos[1], scarfAnchor.localPos[2]);
        scarfAnchor.bone.add(scarfCollar);

        const scarfKnot = makeMesh('seagull_harbor_scarf_knot', makeRoundedBox(0.038 * S, 0.032 * S, 0.034 * S, 0.010 * S, 2), matCloth);
        scarfKnot.position.set(0.068 * S, -0.008 * S, 0.036 * S);
        scarfCollar.add(scarfKnot);

        const scarfTailA = makeMesh(
            'seagull_harbor_scarf_tail_a',
            makeTaperedTube([[0.068 * S, -0.012 * S, 0.028 * S], [0.115 * S, -0.028 * S, -0.06 * S], [0.135 * S, -0.010 * S, -0.17 * S]], [0.020 * S, 0.024 * S, 0.014 * S], 10, 6, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 1, 0] }),
            matCloth
        );
        scarfCollar.add(scarfTailA);

        const scarfTailB = makeMesh(
            'seagull_harbor_scarf_tail_b',
            makeTaperedTube([[0.062 * S, -0.018 * S, 0.022 * S], [0.092 * S, -0.048 * S, -0.05 * S], [0.102 * S, -0.042 * S, -0.14 * S]], [0.016 * S, 0.019 * S, 0.011 * S], 8, 6, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 1, 0] }),
            matSpot
        );
        scarfCollar.add(scarfTailB);

        const lanternPin = makeMesh('seagull_scarf_beacon_ring', makeLatheProfile([[0, -0.010 * S], [0.016 * S, -0.010 * S], [0.018 * S, 0], [0.016 * S, 0.010 * S], [0, 0.010 * S]], 10), matBrass);
        lanternPin.position.set(0.078 * S, -0.008 * S, 0.052 * S);
        lanternPin.rotation.x = Math.PI * 0.5;
        scarfCollar.add(lanternPin);

        const lanternGem = makeMesh('seagull_scarf_beacon_core', makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)), matGlow, false);
        lanternGem.position.set(0.078 * S, -0.008 * S, 0.062 * S);
        scarfCollar.add(lanternGem);
    }

    const wingChains = {};
    for (const side of ['l', 'r']) {
        const chain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body',
            wingType: 'avian',
            scale: S,
            scapulaHalfW: L.chestRx * 0.84,
            scapulaY: L.chestRy * 0.22,
            scapulaZ: L.halfL * 0.20,
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount: wingFold
        });
        wingChains[side] = chain;
        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);

        buildAvianWingPlumage(chain, {
            primary: matTip,
            covert: matMantle,
            secondary: matMantle,
            tip: matTip,
            frame: matWhite
        }, {
            scale: S,
            style: 'avian_organic',
            scapularCount: 5,
            secondaryCount: 7,
            primaryCount: 8,
            chordScale: 1.04,
            includeLeadingArm: true
        });

        addCollider({
            name: `col_wing_${side}`,
            type: 'box',
            parentNode: chain.elbowPivot,
            center: [chain.sgn * (L.radiusLen * 0.55), 0, -0.06 * S],
            halfExtents: [L.radiusLen * 0.65, 0.045 * S, 0.14 * S],
            rot: [0, chain.sgn * -0.15, 0],
            layer: 'creature'
        });
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matWhite, {
        scale: S, style: 'terrestrial', name: 'seagull_tail_base',
        zAttach: -L.halfL * 0.78, embed: 0.03 * S, length: L.tailLen * 0.42, droopY: -0.015 * S,
        rBase: 0.068 * S, rMid: 0.052 * S, rTip: 0.036 * S,
        boneCount: 2, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_rudder', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-30, 30], y: [-25, 25] } });
    }

    const tailFeatherCount = 7;
    for (let i = 0; i < tailFeatherCount; i++) {
        const u = (i / (tailFeatherCount - 1)) * 2 - 1;
        const fLen = L.tailLen * (0.72 - Math.abs(u) * 0.12);
        const fMesh = makeMesh(
            `seagull_tail_feather_${i}`,
            makeFeatherGeo(fLen, 0.052 * S, 0.008 * S, { droop: 0.05, curveX: u * 0.04, side: u >= 0 ? 'l' : 'r' }),
            Math.abs(u) > 0.72 ? matTip : matWhite
        );
        fMesh.position.set(u * 0.022 * S, -Math.abs(u) * 0.006 * S, 0.020 * S);
        fMesh.rotation.set(0.05, Math.PI - u * 0.34, u * 0.08);
        tailRes.tipBone.add(fMesh);
    }

    const webShape = [
        [0, 0],
        [-0.036 * S, -0.054 * S],
        [-0.014 * S, -0.046 * S],
        [0, -0.062 * S],
        [0.014 * S, -0.046 * S],
        [0.036 * S, -0.054 * S]
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const legPivot = markNamedPart(mountPivotAtLocal(`leg_${side}_pivot`, bodyOffset, [sgn * 0.064 * S, sRear.botY + 0.024 * S, -L.halfL * 0.36], {
            role: 'landing_leg', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-40, 65] }
        }));
        const legOff = makeOffsetGroup(legPivot, `leg_${side}_offset`, { rot: [0.68, 0, sgn * 0.06], pos: [0, 0, 0] });

        const thigh = makeMesh(
            `seagull_thigh_${side}`,
            makeLatheProfile([[0, 0.024 * S], [0.030 * S, 0.016 * S], [0.026 * S, -0.024 * S], [0.014 * S, -0.054 * S], [0, -0.058 * S]], 10),
            matWhite
        );
        legOff.add(thigh);

        const tarsus = makeMesh(
            `seagull_tarsus_${side}`,
            makeTaperedTube([[0, -0.042 * S, 0], [0, -0.092 * S, -0.012 * S], [0, -0.132 * S, 0.004 * S]], [0.011 * S, 0.009 * S, 0.010 * S], 8, 7),
            matBeak
        );
        legOff.add(tarsus);

        const web = makeMesh(`seagull_webfoot_${side}`, makeBeveledExtrude(webShape, 0.008 * S, 0.0025 * S, { axis: 'y' }), matBeak);
        web.position.set(0, -0.132 * S, 0.008 * S);
        web.rotation.x = 0.22;
        legOff.add(web);

        for (let t = -1; t <= 1; t++) {
            const toe = makeMesh(
                `seagull_toe_${side}_${t + 1}`,
                makeTaperedTube([[0, 0, 0], [t * 0.032 * S, -0.004 * S, 0.052 * S]], [0.007 * S, 0.004 * S], 6, 6),
                matBeak
            );
            toe.position.set(0, -0.132 * S, 0.006 * S);
            toe.rotation.x = 0.22;
            legOff.add(toe);
        }

        if (side === 'l') {
            const legBand = makeMesh(
                'seagull_brass_leg_band',
                makeLatheProfile([[0, -0.010 * S], [0.014 * S, -0.010 * S], [0.015 * S, 0], [0.014 * S, 0.010 * S], [0, 0.010 * S]], 12),
                matBrass
            );
            legBand.position.set(0, -0.096 * S, -0.008 * S);
            legOff.add(legBand);

            const trackerBead = makeMesh('seagull_band_tracker_bead', makeFaceted(new THREE.OctahedronGeometry(0.007 * S, 0)), matGlow, false);
            trackerBead.position.set(0.014 * S, -0.096 * S, -0.004 * S);
            legOff.add(trackerBead);
        }
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.50, 0.02 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.018 * S, L.headLen * 0.98], [0, 0, 0], { accepts: ['vfx_breath', 'prop_small'] });

    addAutoCollider(torsoMesh, { name: 'col_seagull_body', type: 'capsule', axis: 'z', parentNode: bodyOffset, layer: 'creature' });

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
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            foldedWidth: Number(L.foldedWidth.toFixed(4))
        }
    });
}