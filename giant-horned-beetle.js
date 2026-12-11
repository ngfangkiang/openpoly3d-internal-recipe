// Asset: giant_horned_beetle | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Hexapod Giant Horned Beetle with articulated elytra, hindwings, mandibles, antennae, and 6-leg walker rig.
// Archetype: creature_mount | Rig: quadruped_creature (hexapod multiped) | Pivot: bottom-center

export const meta = {
    id: 'giant_horned_beetle',
    name: 'Giant Horned Beetle',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'openable_wing_cases'],
    sceneTags: ['insect', 'beetle', 'rhinoceros_beetle', 'giant_bug', 'arthropod', 'mount', 'creature'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_scarab', options: ['obsidian_scarab', 'emerald_hercules', 'amber_goliath'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hornLength: { type: 'number', group: 'proportion', default: 0.74, min: 0.48, max: 1.04, step: 0.04 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        wingSpread: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian War Scarab', values: { colorway: 'obsidian_scarab', accentColor: '', hornLength: 0.74, armorTier: 2, wingSpread: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Amber Beetle', values: { colorway: 'amber_goliath', accentColor: '', hornLength: 0.48, armorTier: 0, wingSpread: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Emerald Hercules Titan', values: { colorway: 'emerald_hercules', accentColor: '', hornLength: 1.04, armorTier: 3, wingSpread: 0.2, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night Flight Scarab', values: { colorway: 'obsidian_scarab', accentColor: '#00E5FF', hornLength: 0.80, armorTier: 2, wingSpread: 0.85, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Scout Winged Goliath', values: { colorway: 'amber_goliath', accentColor: '#FF9E2C', hornLength: 0.92, armorTier: 1, wingSpread: 0.65, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['giant_stag_beetle', 'glowing_fungus_cluster', 'forest_ranger_chibi', 'mossy_hollow_log'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout, rand,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
        makeConformedSaddlePad, buildSaddleBedroll, buildMechanicalLeg,
        makeLoftSurface, makeTaperedTube, makeBeveledExtrude, makeCurvedPatch,
        makeRoundedBox, makeSmoothBlob, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_scarab', 'emerald_hercules', 'amber_goliath'], 'obsidian_scarab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hornLength = clamp(options.hornLength, 0.48, 1.04, 0.74);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const wingSpread = clamp(options.wingSpread, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, hornLength, armorTier, wingSpread, nightMode, scale: S });

    const PALETTES = {
        obsidian_scarab: {
            chitin: '#262B38', pronotum: '#1C202B', belly: '#5C4634',
            leather: '#5A3A22', metal: '#D4A24C', eye: '#FF9E2C', wing: '#E8B86B', rune: '#00E5FF'
        },
        emerald_hercules: {
            chitin: '#245A46', pronotum: '#1A3E33', belly: '#7A6342',
            leather: '#4E3420', metal: '#DFB45A', eye: '#FFB830', wing: '#DFC578', rune: '#4BFFB8'
        },
        amber_goliath: {
            chitin: '#7A3E1D', pronotum: '#4A2414', belly: '#A87C4F',
            leather: '#3E281B', metal: '#C49A48', eye: '#2A1D16', wing: '#F2C97D', rune: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_scarab;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        S,
        len: 1.54 * S,
        halfL: 0.77 * S,
        chestRx: 0.42 * S,
        chestRy: 0.28 * S,
        hipY: 0.46 * S,
        headLen: 0.34 * S,
        headW: 0.28 * S,
        headH: 0.21 * S,
        hornLen: hornLength * S,
        pronotumZ0: 0.16 * S,
        pronotumZ1: 0.64 * S,
        elytraZ0: -0.76 * S,
        elytraZ1: 0.18 * S,
        saddleZ: 0.34 * S,
        legFrontZ: 0.40 * S,
        legMidZ: 0.04 * S,
        legRearZ: -0.34 * S,
        rFootPad: 0.032 * S,
        armorTier,
        wingSpread
    });

    const matChitin = makeMat('mat_beetle_chitin', 'primary_surface', {
        color: pal.chitin, roughness: 0.34, metalness: 0.18, hdrMetalness: 0.42,
        clearcoat: 0.45, clearcoatRoughness: 0.22, microKind: 'scales', aoMode: 'warm'
    });
    const matPronotum = makeMat('mat_beetle_pronotum', 'secondary_trim', {
        color: pal.pronotum, roughness: 0.40, metalness: 0.14, hdrMetalness: 0.36,
        clearcoat: 0.35, clearcoatRoughness: 0.26, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_beetle_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.68, metalness: 0.04, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matLeather = makeMat('mat_beetle_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_beetle_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matEye = makeMat('mat_beetle_eye', 'glass_clear', {
        color: pal.eye, roughness: 0.10, metalness: 0.18,
        emissive: pal.eye, emissiveIntensity: nightMode ? 0.55 : 0.08,
        dayEmissive: pal.eye, dayEmissiveIntensity: 0.08,
        nightEmissive: pal.eye, nightEmissiveIntensity: 0.55
    });
    const matWing = makeMat('mat_beetle_wing', 'glass_clear', {
        color: pal.wing, roughness: 0.16, metalness: 0.06,
        transparent: true, opacity: 0.62, depthWrite: false, side: THREE.FrontSide
    });
    const matRune = makeMat('mat_beetle_rune', 'emissive_core', {
        color: runeHex, roughness: 0.12, metalness: 0.10,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matDecal = makeCanvasDecal('mat_beetle_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.fillStyle = pal.metal;
        ctx.lineWidth = Math.max(4, w * 0.024);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.14);
        ctx.lineTo(w * 0.72, h * 0.42);
        ctx.lineTo(w * 0.5, h * 0.84);
        ctx.lineTo(w * 0.28, h * 0.42);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.44, w * 0.09, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = Math.max(3, w * 0.014);
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.28);
        ctx.quadraticCurveTo(w * 0.5, h * 0.16, w * 0.78, h * 0.28);
        ctx.moveTo(w * 0.26, h * 0.64);
        ctx.quadraticCurveTo(w * 0.5, h * 0.76, w * 0.74, h * 0.64);
        ctx.stroke();
    }, {
        size: 256, roughness: 0.34, metalness: 0.42, alphaTest: 0.18,
        nightEmissive: runeHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_scarab;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_beetle_chitin) matByName.mat_beetle_chitin.color.set(p.chitin);
        if (matByName.mat_beetle_pronotum) matByName.mat_beetle_pronotum.color.set(p.pronotum);
        if (matByName.mat_beetle_belly) matByName.mat_beetle_belly.color.set(p.belly);
        if (matByName.mat_beetle_leather) matByName.mat_beetle_leather.color.set(p.leather);
        if (matByName.mat_beetle_brass) matByName.mat_beetle_brass.color.set(p.metal);
        if (matByName.mat_beetle_wing) matByName.mat_beetle_wing.color.set(p.wing);
        if (matByName.mat_beetle_eye) {
            matByName.mat_beetle_eye.color.set(p.eye);
            setDayEmissive(matByName.mat_beetle_eye, p.eye, 0.08);
            setNightEmissive(matByName.mat_beetle_eye, p.eye, 0.55);
        }
        if (matByName.mat_beetle_rune) {
            matByName.mat_beetle_rune.color.set(r);
            setDayEmissive(matByName.mat_beetle_rune, r, 0.22);
            setNightEmissive(matByName.mat_beetle_rune, r, 1.45);
        }
    });

    const bodyPivot = markNamedPart(mountPivotAtLocal('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-30, 30], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.94, 0.86, 0.032 * S, {
        dorsalRidge: 0.04, sternalKeel: 0.06, bellyFlat: 0.18
    });
    const torsoMesh = markNamedPart(makeMesh('beetle_abdomen_core', torsoSpec.makeTorsoGeo({
        tubularSeg: lodSeg(14, 10), radialSeg: lodSeg(14, 10)
    }), matBelly));
    bodyPivot.add(torsoMesh);

    const sterniteZs = [-0.52, -0.26, 0.0, 0.26];
    for (const [i, zNorm] of sterniteZs.entries()) {
        const zPos = zNorm * S;
        const sl = torsoSpec.evalAtZ(zPos);
        const wPlate = sl.rx * 1.56;
        const hPlate = 0.22 * S;
        const patchGeo = makeCurvedPatch(wPlate, hPlate, 0.022 * S, 1.0 / (sl.rx * 1.08), 0.18, { segX: 6, segY: 3, oval: 0.35 });
        const sternite = makeMesh(`ventral_sternite_${i + 1}`, patchGeo, matPronotum);
        sternite.position.set(0, sl.botY + 0.014 * S, zPos);
        sternite.rotation.set(Math.PI * 0.5, 0, 0);
        bodyPivot.add(sternite);
    }

    const sFront = torsoSpec.evalAtZ(L.pronotumZ1 - 0.08 * S);
    const sMid = torsoSpec.evalAtZ(L.elytraZ1);
    const sRear = torsoSpec.evalAtZ(L.elytraZ0 + 0.14 * S);

    const pronotumPath = [
        [0, sMid.cy + 0.03 * S, L.pronotumZ0 - 0.04 * S],
        [0, sMid.cy + 0.08 * S, (L.pronotumZ0 + L.pronotumZ1) * 0.5],
        [0, sFront.cy + 0.05 * S, L.pronotumZ1 - 0.06 * S],
        [0, sFront.cy - 0.02 * S, L.pronotumZ1 + 0.06 * S]
    ];
    const pronotumProfile = [
        [-1.0, -0.26], [-0.94, 0.22], [-0.58, 0.78], [0.0, 1.0],
        [0.58, 0.78], [0.94, 0.22], [1.0, -0.26], [0.76, -0.42], [-0.76, -0.42]
    ];
    const pronotumGeo = makeLoftSurface(pronotumPath, [
        { t: 0.0, profile: pronotumProfile, scaleX: L.chestRx * 1.12, scaleY: L.chestRy * 1.04 },
        { t: 0.42, profile: pronotumProfile, scaleX: L.chestRx * 1.16, scaleY: L.chestRy * 1.14 },
        { t: 0.78, profile: pronotumProfile, scaleX: L.chestRx * 0.94, scaleY: L.chestRy * 0.92 },
        { t: 1.0, profile: pronotumProfile, scaleX: L.chestRx * 0.58, scaleY: L.chestRy * 0.54 }
    ], { tubularSeg: lodSeg(12, 8), radialSeg: lodSeg(12, 8), normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
    const pronotumMesh = markNamedPart(makeMesh('beetle_pronotum_shield', pronotumGeo, matPronotum));
    bodyPivot.add(pronotumMesh);

    mountSurfaceDecal('pronotum_crest_decal', pronotumMesh, matDecal, [0.28 * S, 0.24 * S], {
        face: '+y', surfaceOffset: 0.005 * S, offsetUV: [0, -0.02 * S], conformToSurface: 'auto', parent: bodyPivot
    });

    const thoracicHornPts = [
        [0, sMid.topY + 0.05 * S, L.pronotumZ0 + 0.16 * S],
        [0, sMid.topY + 0.22 * S, L.pronotumZ1 - 0.04 * S],
        [0, sMid.topY + 0.29 * S, L.pronotumZ1 + 0.18 * S],
        [0, sMid.topY + 0.23 * S, L.pronotumZ1 + 0.34 * S + L.hornLen * 0.16]
    ];
    const thoracicHornGeo = makeTaperedTube(
        thoracicHornPts,
        [0.095 * S, 0.068 * S, 0.042 * S, 0.014 * S],
        lodSeg(10, 6), lodSeg(8, 6),
        { profile: 'd_trim', normalHint: [0, 1, 0], capEnds: true }
    );
    bodyPivot.add(markNamedPart(makeMesh('thoracic_dorsal_horn', thoracicHornGeo, matPronotum)));

    const scutPts = [[0, 0.11 * S], [0.10 * S, -0.06 * S], [-0.10 * S, -0.06 * S]];
    const scutGeo = makeBeveledExtrude(scutPts, 0.036 * S, 0.010 * S, { axis: 'y', cornerRadius: 0.014 * S });
    const scutellum = markNamedPart(makeMesh('beetle_scutellum', scutGeo, matPronotum));
    scutellum.position.set(0, sMid.topY + 0.042 * S, L.elytraZ1 - 0.03 * S);
    scutellum.rotation.set(0.18, Math.PI, 0);
    bodyPivot.add(scutellum);

    const pygGeo = makeSmoothBlob(0.16 * S, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), scaleX: 1.45, scaleY: 0.85, scaleZ: 1.15, amp: 0.02 });
    const pygidium = makeMesh('abdomen_pygidium_tip', pygGeo, matPronotum);
    pygidium.position.set(0, sRear.cy - 0.02 * S, L.elytraZ0 - 0.01 * S);
    bodyPivot.add(pygidium);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (const [k, zSp] of [-0.46, -0.22].entries()) {
            const spPt = torsoSpec.evalSurfaceAt(zSp * S, sgn * Math.PI * 0.62, 0.004 * S);
            const spiracle = makeMesh(`flank_spiracle_${side}${k + 1}`, makeRoundedBox(0.028 * S, 0.022 * S, 0.065 * S, 0.008 * S, 1, 2.2), matRune);
            spiracle.position.set(...spPt);
            bodyPivot.add(spiracle);
        }
    }

    const elytronShape = [
        [0.0, 0.02], [0.22, 0.14], [0.58, 0.12], [0.92, -0.08],
        [1.0, -0.44], [0.84, -0.58], [0.46, -0.26], [0.06, -0.14]
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const elytronPivot = markNamedPart(mountPivotAtLocal(`elytron_${side}_pivot`, bodyPivot, [
            sgn * 0.018 * S, sMid.topY + 0.045 * S, L.elytraZ1
        ], {
            role: 'wing_case_hinge', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-45, 5], y: sgn > 0 ? [0, 52] : [-52, 0], z: sgn > 0 ? [0, 35] : [-35, 0] }
        }));
        const elytronOffset = makeOffsetGroup(elytronPivot, `elytron_${side}_offset`, {
            rot: [-L.wingSpread * 0.44, sgn * L.wingSpread * 0.62, sgn * L.wingSpread * 0.34]
        });

        const prof = elytronShape.map(([px, py]) => [px * sgn, py]);
        const elyPath = [
            [sgn * 0.02 * S, 0.0, 0.0],
            [sgn * 0.04 * S, 0.045 * S, -0.34 * S],
            [sgn * 0.03 * S, -0.04 * S, -0.72 * S],
            [sgn * 0.01 * S, -0.22 * S, -0.96 * S]
        ];
        const elyGeo = makeLoftSurface(elyPath, [
            { t: 0.0, profile: prof, scaleX: L.chestRx * 0.96, scaleY: L.chestRy * 0.72 },
            { t: 0.38, profile: prof, scaleX: L.chestRx * 1.18, scaleY: L.chestRy * 0.98 },
            { t: 0.76, profile: prof, scaleX: L.chestRx * 0.98, scaleY: L.chestRy * 0.84 },
            { t: 1.0, profile: prof, scaleX: L.chestRx * 0.32, scaleY: L.chestRy * 0.34 }
        ], { tubularSeg: lodSeg(12, 8), radialSeg: lodSeg(10, 8), normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
        const elyMesh = markNamedPart(makeMesh(`elytron_shell_${side}`, elyGeo, matChitin));
        elytronOffset.add(elyMesh);

        const ribPts = [
            [sgn * 0.14 * S, 0.04 * S, -0.06 * S],
            [sgn * 0.24 * S, 0.075 * S, -0.36 * S],
            [sgn * 0.19 * S, -0.01 * S, -0.72 * S],
            [sgn * 0.08 * S, -0.15 * S, -0.90 * S]
        ];
        const ribGeo = makeTaperedTube(ribPts, [0.014 * S, 0.018 * S, 0.015 * S, 0.008 * S], lodSeg(8, 6), 6, { capEnds: true });
        elytronOffset.add(makeMesh(`elytron_rib_${side}`, ribGeo, armorTier >= 3 ? matBrass : matPronotum));

        if (armorTier >= 3) {
            const trimPts = [
                [sgn * 0.34 * S, -0.06 * S, -0.08 * S],
                [sgn * 0.44 * S, -0.05 * S, -0.38 * S],
                [sgn * 0.36 * S, -0.14 * S, -0.72 * S]
            ];
            elytronOffset.add(makeMesh(
                `elytron_gold_trim_${side}`,
                makeTaperedTube(trimPts, [0.016 * S, 0.020 * S, 0.012 * S], lodSeg(8, 6), 6, { capEnds: true }),
                matBrass
            ));
        }

        if (L.wingSpread > 0.08) {
            const hwPivot = mountPivotAtLocal(`hindwing_${side}_pivot`, bodyPivot, [
                sgn * 0.08 * S, sMid.topY + 0.01 * S, L.elytraZ1 - 0.06 * S
            ], {
                role: 'hindwing_flap', order: 'YXZ', axes: ['y', 'z'],
                limitsDeg: { y: sgn > 0 ? [-20, 45] : [-45, 20], z: sgn > 0 ? [-15, 35] : [-35, 15] }
            });
            const hwOffset = makeOffsetGroup(hwPivot, `hindwing_${side}_offset`, {
                rot: [0.12, sgn * (0.28 + L.wingSpread * 0.56), sgn * (0.14 + L.wingSpread * 0.22)]
            });
            const hwPts = [
                [0, 0], [sgn * 0.28 * S, -0.04 * S], [sgn * 0.78 * S, -0.12 * S],
                [sgn * 0.96 * S, -0.26 * S], [sgn * 0.76 * S, -0.44 * S], [sgn * 0.34 * S, -0.40 * S], [0, -0.22 * S]
            ];
            const hwGeo = makeBeveledExtrude(hwPts, 0.008 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.03 * S });
            const hwMesh = makeMesh(`hindwing_membrane_${side}`, hwGeo, matWing, false);
            hwMesh.receiveShadow = false;
            hwOffset.add(hwMesh);

            const veinSpar = makeStrutBetween(
                `hindwing_spar_${side}`,
                [0, 0.006 * S, -0.02 * S],
                [sgn * 0.84 * S, 0.006 * S, -0.18 * S],
                [0.012 * S, 0.006 * S], matPronotum, { radialSeg: 6, parent: hwOffset }
            );
            veinSpar.receiveShadow = false;
        }
    }

    const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', bodyPivot, [
        0, sFront.cy - 0.04 * S, L.pronotumZ1 + 0.02 * S
    ], {
        role: 'head_look', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-24, 24], y: [-32, 32], z: [-16, 16] }
    }));

    const headSpec = {
        headProfile: 'arthropod_insect',
        headLen: L.headLen, craniumW: L.headW, craniumH: L.headH,
        snoutW: L.headW * 0.68, snoutH: L.headH * 0.62, snoutDrop: 0.02 * S
    };
    const headMesh = markNamedPart(makeMesh('beetle_head_capsule', makeCreatureHeadLoft({
        ...headSpec, tubularSeg: lodSeg(10, 8), radialSeg: lodSeg(12, 8)
    }), matPronotum));
    headPivot.add(headMesh);

    const rEye = 0.044 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyePt = evalCreatureHeadPoint(headSpec, 0.44, sgn * 72, -rEye * 0.20);
        const eyeMesh = makeMesh(`compound_eye_${side}`, makeSmoothBlob(rEye, { wSeg: 10, hSeg: 8, scaleX: 0.85, scaleY: 0.92, scaleZ: 1.08, amp: 0 }), matEye);
        eyeMesh.position.set(...eyePt);
        headPivot.add(eyeMesh);

        const browPts = [
            evalCreatureHeadPoint(headSpec, 0.30, sgn * 54, 0.012 * S),
            evalCreatureHeadPoint(headSpec, 0.46, sgn * 58, 0.018 * S),
            evalCreatureHeadPoint(headSpec, 0.62, sgn * 50, 0.010 * S)
        ];
        headPivot.add(makeMesh(`eye_brow_ridge_${side}`, makeTaperedTube(browPts, [0.016 * S, 0.022 * S, 0.014 * S], 6, 6, { capEnds: true }), matPronotum));

        const mandPivot = markNamedPart(mountPivotAtLocal(`mandible_${side}_pivot`, headPivot, [
            sgn * (L.headW * 0.34), -L.headH * 0.24, L.headLen * 0.62
        ], {
            role: 'mandible_pinch', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: sgn > 0 ? [-26, 16] : [-16, 26] }
        }));
        const mandPts = [
            [0, 0, -0.02 * S],
            [sgn * 0.075 * S, -0.01 * S, 0.09 * S],
            [sgn * 0.048 * S, 0.005 * S, 0.21 * S],
            [sgn * 0.005 * S, 0.015 * S, 0.26 * S]
        ];
        mandPivot.add(makeMesh(`mandible_pincer_${side}`, makeTaperedTube(mandPts, [0.032 * S, 0.026 * S, 0.018 * S, 0.006 * S], lodSeg(8, 6), 6, { capEnds: true }), matPronotum));

        const antPivot = markNamedPart(mountPivotAtLocal(`antenna_${side}_pivot`, headPivot, [
            sgn * (L.headW * 0.44), -L.headH * 0.04, L.headLen * 0.50
        ], {
            role: 'antenna_twitch', order: 'YXZ', axes: ['x', 'y'],
            limitsDeg: { x: [-25, 25], y: [-35, 35] }
        }));
        const antPts = [
            [0, 0, 0],
            [sgn * 0.11 * S, 0.02 * S, 0.08 * S],
            [sgn * 0.19 * S, 0.05 * S, 0.17 * S]
        ];
        antPivot.add(makeMesh(`antenna_shaft_${side}`, makeTaperedTube(antPts, [0.013 * S, 0.010 * S, 0.008 * S], 6, 6, { capEnds: true }), matBelly));
        for (const [fIdx, fSpread] of [-0.28, 0.0, 0.28].entries()) {
            const lamella = makeMesh(`antenna_club_${side}${fIdx + 1}`, makeRoundedBox(0.014 * S, 0.012 * S, 0.068 * S, 0.005 * S, 1, 2.2), matBrass);
            lamella.position.set(sgn * (0.195 + fSpread * 0.04) * S, (0.05 + fSpread * 0.02) * S, 0.205 * S);
            lamella.rotation.set(fSpread * 0.45, sgn * (0.45 + fSpread * 0.35), 0);
            antPivot.add(lamella);
        }
    }

    const hornPts = [
        [0, 0.01 * S, L.headLen * 0.42],
        [0, -0.01 * S, L.headLen * 0.72 + L.hornLen * 0.24],
        [0, 0.10 * S + L.hornLen * 0.14, L.headLen * 0.78 + L.hornLen * 0.56],
        [0, 0.28 * S + L.hornLen * 0.34, L.headLen * 0.76 + L.hornLen * 0.84],
        [0, 0.44 * S + L.hornLen * 0.48, L.headLen * 0.70 + L.hornLen * 0.96]
    ];
    const hornRadii = [0.078 * S, 0.058 * S, 0.046 * S, 0.036 * S, 0.024 * S];
    const mainHorn = markNamedPart(makeMesh('giant_rhino_horn', makeTaperedTube(
        hornPts, hornRadii, lodSeg(14, 10), lodSeg(10, 6), { profile: 'd_trim', normalHint: [0, 1, 0], capEnds: true }
    ), matPronotum));
    headPivot.add(mainHorn);

    const tipBase = hornPts[4];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const forkPts = [
            [tipBase[0], tipBase[1] - 0.01 * S, tipBase[2] - 0.01 * S],
            [tipBase[0] + sgn * (0.07 * S + L.hornLen * 0.06), tipBase[1] + 0.06 * S + L.hornLen * 0.08, tipBase[2] + 0.04 * S],
            [tipBase[0] + sgn * (0.11 * S + L.hornLen * 0.10), tipBase[1] + 0.12 * S + L.hornLen * 0.12, tipBase[2] - 0.01 * S]
        ];
        headPivot.add(makeMesh(`horn_fork_tine_${side}`, makeTaperedTube(forkPts, [0.024 * S, 0.018 * S, 0.006 * S], 6, 6, { capEnds: true }), matPronotum));
    }

    const serrationAnchor = hornPts[2];
    const toothGeo = makeTaperedTube([
        [0, serrationAnchor[1] + 0.02 * S, serrationAnchor[2] - 0.01 * S],
        [0, serrationAnchor[1] + 0.085 * S, serrationAnchor[2] - 0.045 * S]
    ], [0.024 * S, 0.007 * S], 4, 6, { capEnds: true });
    headPivot.add(makeMesh('horn_inner_tooth', toothGeo, matPronotum));

    if (armorTier >= 1) {
        const bandPos = hornPts[2];
        const bandGeo = makeRoundedBox(0.115 * S, 0.042 * S, 0.095 * S, 0.012 * S, 1, 2.2);
        const hornBand = makeMesh('horn_battle_band_asym', bandGeo, matBrass);
        hornBand.position.set(0.006 * S, bandPos[1], bandPos[2]);
        hornBand.rotation.set(-0.62, 0.08, 0.16);
        headPivot.add(hornBand);
    }

    if (armorTier >= 3) {
        const crestRune = makeMesh('horn_base_rune_core', makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.25, amp: 0 }), matRune);
        crestRune.position.set(0, 0.068 * S, L.headLen * 0.56);
        headPivot.add(crestRune);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const spurPts = [
                [sgn * 0.06 * S, 0.02 * S, L.headLen * 0.48],
                [sgn * 0.14 * S, 0.10 * S, L.headLen * 0.62]
            ];
            headPivot.add(makeMesh(`horn_crown_spur_${side}`, makeTaperedTube(spurPts, [0.022 * S, 0.006 * S], 5, 6, { capEnds: true }), matBrass));
        }
    }

    const legSpecs = [
        { idx: 1, z: L.legFrontZ, yaw: 34, kneeOut: 0.24 * S, kneeY: 0.12 * S, footOut: 0.44 * S, zKnee: 0.16 * S, zFoot: 0.30 * S, rFem: 0.056 * S, rTib: 0.040 * S },
        { idx: 2, z: L.legMidZ, yaw: 0, kneeOut: 0.30 * S, kneeY: 0.14 * S, footOut: 0.52 * S, zKnee: -0.02 * S, zFoot: -0.04 * S, rFem: 0.060 * S, rTib: 0.042 * S },
        { idx: 3, z: L.legRearZ, yaw: -32, kneeOut: 0.28 * S, kneeY: 0.13 * S, footOut: 0.48 * S, zKnee: -0.18 * S, zFoot: -0.34 * S, rFem: 0.064 * S, rTib: 0.044 * S }
    ];

    let frontLegLen = 0.5 * S;
    let rearLegLen = 0.5 * S;
    for (const cfg of legSpecs) {
        const sLeg = torsoSpec.evalAtZ(cfg.z);
        const coxaY = sLeg.cy - sLeg.ry * 0.42;
        const footY = -L.hipY + L.rFootPad;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const coxaPos = [sgn * (sLeg.rx * 0.66), coxaY, cfg.z];
            const kneePos = [sgn * (sLeg.rx + cfg.kneeOut), coxaY + cfg.kneeY, cfg.z + cfg.zKnee];
            const footPos = [sgn * (sLeg.rx + cfg.footOut), footY, cfg.z + cfg.zFoot];

            const leg = buildMechanicalLeg(`leg_${side}${cfg.idx}`, bodyPivot, {
                coxaPos, kneePos, footPos,
                yawDeg: sgn * cfg.yaw,
                includeFemurPivot: true,
                includeAnklePivot: false,
                coxaLimitsDeg: { y: [-24, 24] },
                femurLimitsDeg: { x: [-26, 26], z: [-28, 28] },
                kneeLimitsDeg: { x: [-40, 35], z: [-35, 35] }
            });
            if (cfg.idx === 1 && side === 'l') frontLegLen = leg.legLength;
            if (cfg.idx === 3 && side === 'l') rearLegLen = leg.legLength;

            const coxaSocket = makeMesh(`coxa_joint_${side}${cfg.idx}`, makeSmoothBlob(cfg.rFem * 1.15, { wSeg: 8, hSeg: 6, amp: 0 }), matBelly);
            leg.coxaPivot.add(coxaSocket);

            makeStrutBetween(
                `femur_seg_${side}${cfg.idx}`,
                [0, 0, 0], leg.femurEndLocal,
                [cfg.rFem, cfg.rFem * 0.84], matChitin,
                { embed: 0.02 * S, radialSeg: lodSeg(8, 6), parent: leg.femurHost }
            );

            const kneeCap = makeMesh(`knee_knuckle_${side}${cfg.idx}`, makeSmoothBlob(cfg.rFem * 0.88, { wSeg: 8, hSeg: 6, amp: 0 }), armorTier >= 3 && cfg.idx === 1 ? matBrass : matPronotum);
            leg.kneePivot.add(kneeCap);

            makeStrutBetween(
                `tibia_seg_${side}${cfg.idx}`,
                [0, 0, 0], leg.footEndLocal,
                [cfg.rTib * 1.05, cfg.rTib * 0.62], matPronotum,
                { embed: 0.018 * S, radialSeg: lodSeg(8, 6), parent: leg.kneePivot }
            );

            for (const frac of [0.38, 0.68]) {
                const spBase = [
                    leg.footEndLocal[0] * frac,
                    leg.footEndLocal[1] * frac,
                    leg.footEndLocal[2] * frac
                ];
                const spTip = [
                    spBase[0] + sgn * 0.055 * S,
                    spBase[1] - 0.025 * S,
                    spBase[2] - 0.03 * S
                ];
                makeStrutBetween(
                    `tibia_spur_${side}${cfg.idx}_${Math.round(frac * 10)}`,
                    spBase, spTip, [0.015 * S, 0.004 * S], matPronotum,
                    { embedA: 0.01 * S, embedB: 0, radialSeg: 5, parent: leg.kneePivot }
                );
            }

            const footGrp = makeGroup(`tarsus_foot_${side}${cfg.idx}`);
            footGrp.position.set(...leg.footEndLocal);
            leg.kneePivot.add(footGrp);

            const tarsusPad = makeMesh(`tarsus_pad_${side}${cfg.idx}`, makeRoundedBox(0.068 * S, 0.036 * S, 0.088 * S, 0.012 * S, 1, 2.2), matBelly);
            tarsusPad.position.set(0, -0.012 * S, 0.014 * S);
            footGrp.add(tarsusPad);

            for (const clawSgn of [-1, 1]) {
                const clawPts = [
                    [clawSgn * 0.018 * S, -0.010 * S, 0.038 * S],
                    [clawSgn * 0.032 * S, -0.018 * S, 0.082 * S],
                    [clawSgn * 0.024 * S, -0.028 * S, 0.106 * S]
                ];
                footGrp.add(makeMesh(`tarsus_claw_${side}${cfg.idx}_${clawSgn > 0 ? 'a' : 'b'}`, makeTaperedTube(clawPts, [0.012 * S, 0.008 * S, 0.003 * S], 5, 5, { capEnds: true }), matPronotum));
            }
        }
    }

    if (armorTier >= 1) {
        const saddlePad = markNamedPart(makeMesh(
            'beetle_saddle_harness',
            makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.16 * S, L.saddleZ + 0.16 * S, {
                thickness: 0.026 * S, clearance: 0.048 * S, spanAngleDeg: 72
            }),
            matLeather
        ));
        bodyPivot.add(saddlePad);

        buildSaddleBedroll('beetle_bedroll_r', torsoSpec, { cloth: matBelly, strap: matLeather, buckle: matBrass }, {
            scale: S, zCenter: L.saddleZ - 0.14 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });
    }

    if (armorTier >= 2) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const collarPt = torsoSpec.evalSurfaceAt(L.pronotumZ1 - 0.12 * S, sgn * 0.78, 0.052 * S);
            const paulPlate = makeMesh(`pronotum_collar_plate_${side}`, makeRoundedBox(0.055 * S, 0.12 * S, 0.22 * S, 0.016 * S, 1, 2.4), matBrass);
            paulPlate.position.set(...collarPt);
            paulPlate.rotation.set(0.12, sgn * 0.24, -sgn * 0.42);
            bodyPivot.add(paulPlate);

            const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [
                sgn * (L.chestRx * 1.06), sMid.cy + 0.06 * S, L.saddleZ
            ], {
                role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-25, 35], z: [-15, 25] }
            });
            const strapMesh = makeMesh(`stirrup_strap_${side}`, makeRoundedBox(0.022 * S, 0.22 * S, 0.046 * S, 0.008 * S, 1, 2.2), matLeather);
            strapMesh.position.set(0, -0.11 * S, 0);
            stPivot.add(strapMesh);

            const ironMesh = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.034 * S, 0.065 * S, 0.084 * S, 0.010 * S, 1, 2.2), matBrass);
            ironMesh.position.set(0, -0.23 * S, 0);
            stPivot.add(ironMesh);

            addSocket(`stirrup_${side}`, stPivot, [0, -0.24 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        }

        const lanternFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ + 0.04 * S, Math.PI * 0.42, 0.055 * S);
        const lanternGrp = makeGroup('flank_rune_lantern_l');
        lanternGrp.position.set(...lanternFrame.pos);
        lanternGrp.rotation.set(0, 0, -0.35 + (rand() - 0.5) * 0.06);
        bodyPivot.add(lanternGrp);

        lanternGrp.add(makeMesh('lantern_housing_l', makeRoundedBox(0.072 * S, 0.115 * S, 0.072 * S, 0.016 * S, 1, 2.2), matBrass));
        const rLanternCore = 0.030 * S;
        lanternGrp.add(makeMesh('lantern_core_l', makeSmoothBlob(rLanternCore, { wSeg: 8, hSeg: 6, scaleY: 1.35, amp: 0 }), matRune));
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.082 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headPivot, [0, L.headH * 0.65, L.headLen * 0.36], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -L.headH * 0.22, L.headLen * 0.86], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('saddlebag_l', bodyPivot, torsoSpec.evalSurfaceAt(L.saddleZ - 0.14 * S, Math.PI * 0.44, 0.04 * S), [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('saddlebag_r', bodyPivot, torsoSpec.evalSurfaceAt(L.saddleZ - 0.14 * S, -Math.PI * 0.44, 0.04 * S), [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(torsoMesh, { name: 'col_beetle_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z', pad: 0.06 * S });
    addAutoCollider([headMesh, mainHorn], { name: 'col_beetle_horn', type: 'box', parentNode: headPivot, layer: 'creature', pad: 0.03 * S });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontLegLen + rearLegLen) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.legFrontZ - L.legRearZ).toFixed(4)),
            stridePhaseCount: 6,
            saddleStraddleWidth: Number((L.chestRx * 2.1).toFixed(4))
        }
    });
}