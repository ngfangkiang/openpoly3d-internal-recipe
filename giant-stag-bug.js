// Asset: giant_stag_bug | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Giant Stag Bug (Lucanidae) hexapod creature mount with articulated mandibles, elytra, and explorer harness.
export const meta = {
    id: 'giant_stag_bug',
    name: 'Giant Stag Bug',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'articulated_mandibles', 'hexapod_walker'],
    sceneTags: ['insect', 'beetle', 'stag_beetle', 'arthropod', 'giant_bug', 'creature', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_mahogany', options: ['obsidian_mahogany', 'emerald_scarab', 'gilded_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mandibleScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.05 },
        elytraOpen: { type: 'number', group: 'structure', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        carapaceTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mahogany Stag', values: { colorway: 'obsidian_mahogany', accentColor: '', mandibleScale: 1.0, elytraOpen: 0.0, carapaceTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Juvenile', values: { colorway: 'obsidian_mahogany', accentColor: '', mandibleScale: 0.75, elytraOpen: 0.0, carapaceTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Gilded War Stag', values: { colorway: 'gilded_amber', accentColor: '', mandibleScale: 1.35, elytraOpen: 0.5, carapaceTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Bioluminescent Scarab', values: { colorway: 'emerald_scarab', accentColor: '#00E5FF', mandibleScale: 1.1, elytraOpen: 0.3, carapaceTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Flight-Ready Beetle', values: { colorway: 'emerald_scarab', accentColor: '#FF9E2C', mandibleScale: 1.2, elytraOpen: 0.8, carapaceTier: 1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['giant_rhino_beetle', 'leaf_cutter_ant', 'glow_mushroom_lamp', 'forest_ranger_pack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        makeConformedSaddlePad, buildSaddleBedroll, buildMechanicalLeg,
        makeRoundedBox, makeLoftSurface, makeTaperedTube, makeLatheProfile, makeCurvedPatch,
        makeSubdividedSheet, makeSmoothBlob, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_mahogany', 'emerald_scarab', 'gilded_amber'], 'obsidian_mahogany');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mandibleScale = clamp(options.mandibleScale, 0.75, 1.35, 1.0);
    const elytraOpen = clamp(options.elytraOpen, 0.0, 1.0, 0.0);
    const carapaceTier = clampInt(options.carapaceTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, mandibleScale, elytraOpen, carapaceTier, nightMode, scale: S });

    const PALETTES = {
        obsidian_mahogany: {
            carapace: '#4A1F18', pronotum: '#351612', belly: '#8C6245', joint: '#271A17',
            mandible: '#2B1310', wing: '#D8A24A', leather: '#5A3A22', cloth: '#3B6E52',
            brass: '#D4A24C', eye: '#FF9E2C', glow: '#FF9E2C'
        },
        emerald_scarab: {
            carapace: '#1B5E48', pronotum: '#144436', belly: '#758A63', joint: '#1B2825',
            mandible: '#172E28', wing: '#7AD7C9', leather: '#4D3624', cloth: '#6A4C7D',
            brass: '#DFB65C', eye: '#00E5FF', glow: '#00E5FF'
        },
        gilded_amber: {
            carapace: '#99531A', pronotum: '#733910', belly: '#C89B62', joint: '#3B2314',
            mandible: '#4B220B', wing: '#F2C96B', leather: '#52301C', cloth: '#9E2F3B',
            brass: '#E6B84C', eye: '#FF5252', glow: '#FFB833'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_mahogany;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hipY: 0.48 * S,
        abdomenLen: 1.08 * S,
        halfL: 0.54 * S,
        abdomenRx: 0.34 * S,
        abdomenRy: 0.25 * S,
        pronotumZ: 0.52 * S,
        pronotumW: 0.62 * S,
        pronotumH: 0.34 * S,
        pronotumD: 0.44 * S,
        headZ: 0.74 * S,
        headY: 0.01 * S,
        headLen: 0.34 * S,
        mandibleLen: 0.64 * S * mandibleScale,
        elytraHingeZ: 0.32 * S,
        elytraLen: 0.88 * S,
        saddleZ: 0.04 * S,
        frontLegZ: 0.38 * S,
        midLegZ: 0.04 * S,
        rearLegZ: -0.28 * S,
        rEye: 0.042 * S,
        rSpiracle: 0.022 * S
    });

    const matCarapace = makeMat('mat_stag_carapace', 'primary_surface', {
        color: pal.carapace, roughness: 0.28, metalness: 0.22, clearcoat: 0.55, clearcoatRoughness: 0.18,
        microKind: 'scales', aoMode: 'warm'
    });
    const matPronotum = makeMat('mat_stag_pronotum', 'primary_surface', {
        color: pal.pronotum, roughness: 0.30, metalness: 0.20, clearcoat: 0.48, clearcoatRoughness: 0.20,
        microKind: 'scales', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_stag_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.64, metalness: 0.04, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matJoint = makeMat('mat_stag_joint', 'secondary_trim', {
        color: pal.joint, roughness: 0.80, metalness: 0.04, microKind: 'leather'
    });
    const matMandible = makeMat('mat_stag_mandible', 'secondary_trim', {
        color: pal.mandible, roughness: 0.32, metalness: 0.18, clearcoat: 0.42, clearcoatRoughness: 0.22,
        microKind: 'horn_bone'
    });
    const matLeather = makeMat('mat_stag_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_stag_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_stag_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matWing = makeMat('mat_stag_wing', 'glass_clear', {
        color: pal.wing, roughness: 0.16, metalness: 0.14, transparent: true, opacity: 0.62,
        side: THREE.DoubleSide, depthWrite: false
    });
    const matGlow = makeMat('mat_stag_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('decal_stag_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.14);
        ctx.lineTo(w * 0.78, h * 0.5);
        ctx.lineTo(w * 0.5, h * 0.86);
        ctx.lineTo(w * 0.22, h * 0.5);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.09, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(w * 0.32, h * 0.24);
        ctx.quadraticCurveTo(w * 0.5, h * 0.36, w * 0.68, h * 0.24);
        ctx.moveTo(w * 0.32, h * 0.76);
        ctx.quadraticCurveTo(w * 0.5, h * 0.64, w * 0.68, h * 0.76);
        ctx.stroke();
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.35, alphaTest: 0.15, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_mahogany;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stag_carapace) matByName.mat_stag_carapace.color.set(p.carapace);
        if (matByName.mat_stag_pronotum) matByName.mat_stag_pronotum.color.set(p.pronotum);
        if (matByName.mat_stag_belly) matByName.mat_stag_belly.color.set(p.belly);
        if (matByName.mat_stag_joint) matByName.mat_stag_joint.color.set(p.joint);
        if (matByName.mat_stag_mandible) matByName.mat_stag_mandible.color.set(p.mandible);
        if (matByName.mat_stag_cloth) matByName.mat_stag_cloth.color.set(p.cloth);
        if (matByName.mat_stag_brass) matByName.mat_stag_brass.color.set(p.brass);
        if (matByName.mat_stag_wing) matByName.mat_stag_wing.color.set(p.wing);
        if (matByName.mat_stag_glow) {
            matByName.mat_stag_glow.color.set(g);
            setDayEmissive(matByName.mat_stag_glow, g, 0.22);
            setNightEmissive(matByName.mat_stag_glow, g, 1.4);
        }
    });

    const bodyPivot = markNamedPart(mountPivotAtLocal('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-30, 30], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.abdomenLen, L.abdomenRx, L.abdomenRy, 0.94, 0.84, 0.02 * S, {
        dorsalRidge: 0.05, sternalKeel: 0.14, bellyFlat: 0.28
    });
    const abdomenMesh = markNamedPart(makeMesh('stag_abdomen', torsoSpec.makeTorsoGeo({ tubularSeg: 14, radialSeg: 12 }), matBelly));
    bodyPivot.add(abdomenMesh);

    const scuteZs = [-0.34, -0.14, 0.06, 0.26];
    for (const [idx, zFrac] of scuteZs.entries()) {
        const zVal = zFrac * S;
        const sl = torsoSpec.evalAtZ(zVal);
        const scuteGeo = makeCurvedPatch(sl.rx * 1.48, 0.15 * S, 0.018 * S, 1.35 / S, 0.4 / S, { segX: 6, segY: 3 });
        const scute = makeMesh(`ventral_scute_${idx}`, scuteGeo, idx % 2 === 0 ? matBelly : matJoint);
        scute.position.set(0, sl.botY + 0.012 * S, zVal);
        scute.rotation.x = Math.PI * 0.5;
        bodyPivot.add(scute);
        scuteGeo.dispose();
    }

    const pygGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.95, amp: 0.04, seed: 19 });
    const pygMesh = makeMesh('stag_pygidium', pygGeo, matPronotum);
    pygMesh.position.set(0, -0.02 * S, -L.halfL + 0.02 * S);
    bodyPivot.add(pygMesh);
    pygGeo.dispose();

    const spiracleZs = [-0.28 * S, -0.06 * S, 0.14 * S];
    for (const [idx, zPos] of spiracleZs.entries()) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const pt = torsoSpec.evalSurfaceAt(zPos, sgn * Math.PI * 0.56, 0.004 * S);
            const ringGeo = makeLatheProfile([[0, -0.008 * S], [L.rSpiracle * 1.25, -0.008 * S], [L.rSpiracle * 1.15, 0.010 * S], [0, 0.010 * S]], 8);
            const ring = makeMesh(`spiracle_rim_${side}_${idx}`, ringGeo, matJoint);
            ring.position.set(pt[0], pt[1], pt[2]);
            ring.rotation.z = sgn * -Math.PI * 0.5;
            bodyPivot.add(ring);
            ringGeo.dispose();
            const coreGeo = makeSmoothBlob(L.rSpiracle * 0.72, { wSeg: 8, hSeg: 6, scaleX: 0.65, scaleY: 1.0, scaleZ: 1.0 });
            const core = makeMesh(`spiracle_glow_${side}_${idx}`, coreGeo, matGlow);
            core.position.set(pt[0] + sgn * 0.008 * S, pt[1], pt[2]);
            bodyPivot.add(core);
            coreGeo.dispose();
        }
    }

    const sFront = torsoSpec.evalAtZ(L.elytraHingeZ);
    const scutGeo = makeRoundedBox(0.12 * S, 0.045 * S, 0.14 * S, 0.014 * S, 2, 2.3, 0.65);
    const scutMesh = makeMesh('stag_scutellum', scutGeo, matPronotum);
    scutMesh.position.set(0, sFront.topY + 0.012 * S, L.elytraHingeZ - 0.04 * S);
    bodyPivot.add(scutMesh);
    scutGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const elyPivot = markNamedPart(mountPivotAtLocal(`elytra_${side}_pivot`, bodyPivot, [sgn * 0.06 * S, sFront.topY + 0.005 * S, L.elytraHingeZ], {
            role: 'wing_case', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-5, 42], y: side === 'l' ? [0, 48] : [-48, 0], z: side === 'l' ? [-25, 8] : [-8, 25] }
        }));
        const openPitch = elytraOpen * 0.42;
        const openYaw = sgn * elytraOpen * 0.52;
        const openRoll = -sgn * elytraOpen * 0.18;
        const elyOffset = makeOffsetGroup(elyPivot, `elytra_${side}_offset`, { rot: [openPitch, openYaw, openRoll] });

        const elyPath = [
            [sgn * 0.06 * S, 0.01 * S, 0.02 * S],
            [sgn * 0.17 * S, 0.05 * S, -L.elytraLen * 0.34],
            [sgn * 0.16 * S, 0.01 * S, -L.elytraLen * 0.72],
            [sgn * 0.04 * S, -0.09 * S, -L.elytraLen]
        ];
        const elyStations = [
            { t: 0.0, profile: 'd_trim', scaleX: 0.14 * S, scaleY: 0.075 * S },
            { t: 0.35, profile: 'd_trim', scaleX: 0.21 * S, scaleY: 0.105 * S },
            { t: 0.72, profile: 'd_trim', scaleX: 0.19 * S, scaleY: 0.095 * S },
            { t: 1.0, profile: 'd_trim', scaleX: 0.07 * S, scaleY: 0.042 * S }
        ];
        const elyGeo = makeLoftSurface(elyPath, elyStations, { tubularSeg: 12, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] });
        const elyMesh = makeMesh(`elytron_shell_${side}`, elyGeo, matCarapace);
        elyOffset.add(elyMesh);
        elyGeo.dispose();

        for (let r = 0; r < 2; r++) {
            const rxOff = sgn * (0.09 + r * 0.065) * S;
            const ribPts = [
                [rxOff * 0.75, 0.048 * S, -0.04 * S],
                [rxOff * 1.18, 0.095 * S, -L.elytraLen * 0.36],
                [rxOff * 1.08, 0.055 * S, -L.elytraLen * 0.74],
                [sgn * 0.04 * S, -0.055 * S, -L.elytraLen * 0.96]
            ];
            const ribGeo = makeTaperedTube(ribPts, [0.008 * S, 0.013 * S, 0.011 * S, 0.005 * S], 10, 6);
            elyOffset.add(makeMesh(`elytron_rib_${side}_${r}`, ribGeo, carapaceTier >= 3 ? matBrass : matPronotum));
            ribGeo.dispose();
        }

        if (elytraOpen > 0.05) {
            const wingPivot = mountPivotAtLocal(`hindwing_${side}_pivot`, bodyPivot, [sgn * 0.09 * S, sFront.topY - 0.03 * S, L.elytraHingeZ - 0.04 * S], {
                role: 'wing_flap', order: 'YXZ', axes: ['y', 'z'], limitsDeg: { y: [-35, 35], z: [-45, 45] }
            });
            const wingOff = makeOffsetGroup(wingPivot, `hindwing_${side}_offset`, {
                rot: [0.16, sgn * (0.28 + elytraOpen * 0.65), -sgn * (0.08 + elytraOpen * 0.14)]
            });
            const wLen = (0.62 + elytraOpen * 0.36) * S;
            const wWid = 0.28 * S;
            const sheetGeo = makeSubdividedSheet(wWid, wLen, 0.005 * S, {
                segX: 5, segY: 7, topWidthRatio: 0.42, bottomWidthRatio: 0.85, curveZ: 0.03 * S, centered: false
            });
            const wingMesh = makeMesh(`hindwing_membrane_${side}`, sheetGeo, matWing, false);
            wingMesh.receiveShadow = false;
            wingMesh.rotation.x = -Math.PI * 0.5;
            wingMesh.position.set(sgn * 0.06 * S, 0.02 * S, 0);
            wingOff.add(wingMesh);
            sheetGeo.dispose();
            const veinPts = [[0, 0.01 * S, 0], [sgn * 0.12 * S, 0.02 * S, -wLen * 0.48], [sgn * 0.18 * S, 0.01 * S, -wLen * 0.96]];
            const veinGeo = makeTaperedTube(veinPts, [0.010 * S, 0.008 * S, 0.004 * S], 8, 6);
            wingOff.add(makeMesh(`hindwing_vein_${side}`, veinGeo, matJoint));
            veinGeo.dispose();
        }
    }

    const neckCollarGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, scaleX: 1.15, scaleY: 0.82, scaleZ: 0.65, amp: 0.03, seed: 7 });
    const neckCollar = makeMesh('thorax_collar', neckCollarGeo, matJoint);
    neckCollar.position.set(0, 0.01 * S, L.pronotumZ - 0.16 * S);
    bodyPivot.add(neckCollar);
    neckCollarGeo.dispose();

    const pronotumGeo = makeRoundedBox(L.pronotumW, L.pronotumH, L.pronotumD, 0.11 * S, { segments: 3, smoothness: 2.35, taper: 0.88, taperAnchor: 'bottom' });
    const pronotumMesh = markNamedPart(makeMesh('stag_pronotum', pronotumGeo, matPronotum));
    pronotumMesh.position.set(0, 0.06 * S, L.pronotumZ);
    bodyPivot.add(pronotumMesh);
    pronotumGeo.dispose();

    mountSurfaceDecal('pronotum_crest_decal', pronotumMesh, decalCrest, [0.24 * S, 0.24 * S], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0]
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const flangePts = [
            [sgn * (L.pronotumW * 0.46), 0.02 * S, L.pronotumZ + 0.14 * S],
            [sgn * (L.pronotumW * 0.56), 0.04 * S, L.pronotumZ - 0.02 * S],
            [sgn * (L.pronotumW * 0.48), 0.03 * S, L.pronotumZ - 0.17 * S]
        ];
        const flangeGeo = makeTaperedTube(flangePts, [0.024 * S, 0.036 * S, 0.022 * S], 8, 6, { profile: 'd_trim' });
        bodyPivot.add(makeMesh(`pronotum_flange_${side}`, flangeGeo, matCarapace));
        flangeGeo.dispose();
    }

    if (carapaceTier >= 1) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const spurPts = [
                [sgn * (L.pronotumW * 0.42), 0.13 * S, L.pronotumZ + 0.06 * S],
                [sgn * (L.pronotumW * 0.54), 0.18 * S, L.pronotumZ - 0.04 * S],
                [sgn * (L.pronotumW * 0.58), 0.22 * S, L.pronotumZ - 0.14 * S]
            ];
            const spurGeo = makeTaperedTube(spurPts, [0.034 * S, 0.022 * S, 0.006 * S], 8, 6);
            bodyPivot.add(makeMesh(`pronotum_spur_${side}`, spurGeo, carapaceTier >= 3 ? matBrass : matMandible));
            spurGeo.dispose();
        }
    }

    if (carapaceTier >= 3) {
        const crestPts = [
            [0, 0.21 * S, L.pronotumZ + 0.15 * S],
            [0, 0.28 * S, L.pronotumZ + 0.02 * S],
            [0, 0.24 * S, L.pronotumZ - 0.14 * S]
        ];
        const crestGeo = makeTaperedTube(crestPts, [0.022 * S, 0.034 * S, 0.016 * S], 8, 6, { profile: 'blade_lock' });
        bodyPivot.add(makeMesh('pronotum_war_crest', crestGeo, matBrass));
        crestGeo.dispose();
    }

    const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', bodyPivot, [0, L.headY, L.headZ], {
        role: 'head_look', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 26], y: [-35, 35], z: [-15, 15] }
    }));
    const headOffset = makeOffsetGroup(headPivot, 'head_pose_offset', { rot: [0.08, 0, 0] });
    const headSpec = {
        headProfile: 'arthropod_insect', headLen: L.headLen,
        craniumW: 0.42 * S, craniumH: 0.24 * S, snoutW: 0.30 * S, snoutH: 0.16 * S, snoutDrop: 0.02 * S
    };
    const headMesh = markNamedPart(makeMesh('stag_head', makeCreatureHeadLoft(headSpec), matPronotum));
    headOffset.add(headMesh);
    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matPronotum, trim: matJoint, horn: matMandible }, {
        faceHost: headOffset, archetypeRole: 'arthropod_insect', irisColor: pal.eye,
        pupilShape: 'round', hasArticulatedJaw: false, skipNose: true
    });

    const clypeusGeo = makeRoundedBox(0.22 * S, 0.075 * S, 0.10 * S, 0.022 * S, 2, 2.3);
    const clypeusMesh = makeMesh('head_clypeus_plate', clypeusGeo, matCarapace);
    clypeusMesh.position.set(0, -0.02 * S, L.headLen * 0.62);
    headOffset.add(clypeusMesh);
    clypeusGeo.dispose();

    const browJewelGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, scaleX: 1.25, scaleY: 0.75, scaleZ: 0.85 });
    const browJewel = makeMesh('head_ocellus_gem', browJewelGeo, matGlow);
    browJewel.position.set(0, 0.095 * S, L.headLen * 0.36);
    headOffset.add(browJewel);
    browJewelGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const mPivot = markNamedPart(mountPivotAtLocal(`mandible_${side}_pivot`, headOffset, [sgn * 0.15 * S, -0.01 * S, L.headLen * 0.56], {
            role: 'mandible_pincer', order: 'YXZ', axes: ['y'],
            limitsDeg: { y: side === 'l' ? [-28, 18] : [-18, 28] }
        }));
        const mLen = L.mandibleLen;
        const mPts = [
            [0, 0, -0.03 * S],
            [sgn * 0.16 * S * mandibleScale, 0.03 * S, mLen * 0.34],
            [sgn * 0.21 * S * mandibleScale, 0.08 * S, mLen * 0.68],
            [sgn * 0.07 * S * mandibleScale, 0.11 * S, mLen]
        ];
        const mGeo = makeTaperedTube(mPts, [0.058 * S, 0.048 * S, 0.034 * S, 0.012 * S], 14, 8, { profile: 'd_trim', aspect: 1.25 });
        mPivot.add(markNamedPart(makeMesh(`stag_mandible_${side}`, mGeo, matMandible)));
        mGeo.dispose();

        const forkPts = [
            [sgn * 0.16 * S * mandibleScale, 0.09 * S, mLen * 0.78],
            [sgn * 0.12 * S * mandibleScale, 0.14 * S, mLen * 0.94],
            [sgn * 0.04 * S * mandibleScale, 0.17 * S, mLen * 1.05]
        ];
        const forkGeo = makeTaperedTube(forkPts, [0.024 * S, 0.016 * S, 0.006 * S], 8, 6);
        mPivot.add(makeMesh(`mandible_upper_fork_${side}`, forkGeo, matMandible));
        forkGeo.dispose();

        const toothSpecs = [
            { zFrac: 0.38, xIn: 0.12, yOff: 0.04, rBase: 0.022, len: 0.085 },
            { zFrac: 0.58, xIn: 0.17, yOff: 0.07, rBase: 0.026, len: 0.105 },
            { zFrac: 0.74, xIn: 0.15, yOff: 0.09, rBase: 0.018, len: 0.068 }
        ];
        for (const [ti, ts] of toothSpecs.entries()) {
            if (side === 'l' && ti === 1) continue;
            const p0 = [sgn * ts.xIn * S * mandibleScale, ts.yOff * S, mLen * ts.zFrac];
            const p1 = [sgn * (ts.xIn - ts.len) * S * mandibleScale, (ts.yOff + 0.015) * S, mLen * (ts.zFrac + 0.04)];
            const tGeo = makeTaperedTube([p0, p1], [ts.rBase * S, 0.005 * S], 6, 6);
            mPivot.add(makeMesh(`mandible_tooth_${side}_${ti}`, tGeo, matMandible));
            tGeo.dispose();
        }

        if (side === 'l') {
            const scarGeo = makeRoundedBox(0.036 * S, 0.055 * S, 0.045 * S, 0.008 * S, 1, 2.2);
            const scarBand = makeMesh('mandible_battle_clasp_l', scarGeo, matBrass);
            scarBand.position.set(0.18 * S * mandibleScale, 0.065 * S, mLen * 0.56);
            scarBand.rotation.y = -0.25;
            mPivot.add(scarBand);
            scarGeo.dispose();
        }

        if (carapaceTier >= 3) {
            const bandGeo = makeLatheProfile([[0, -0.022 * S], [0.064 * S, -0.022 * S], [0.064 * S, 0.022 * S], [0, 0.022 * S]], 10);
            const band = makeMesh(`mandible_war_band_${side}`, bandGeo, matBrass);
            band.position.set(sgn * 0.11 * S * mandibleScale, 0.02 * S, mLen * 0.22);
            band.rotation.x = Math.PI * 0.5;
            band.rotation.z = -sgn * 0.42;
            mPivot.add(band);
            bandGeo.dispose();
        }

        const antPivot = mountPivotAtLocal(`antenna_${side}_pivot`, headOffset, [sgn * 0.16 * S, 0.02 * S, L.headLen * 0.42], {
            role: 'antenna_twitch', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-35, 35] }
        });
        const scapePts = [[0, 0, 0], [sgn * 0.14 * S, 0.05 * S, 0.08 * S], [sgn * 0.22 * S, 0.07 * S, 0.18 * S]];
        const scapeGeo = makeTaperedTube(scapePts, [0.015 * S, 0.012 * S, 0.010 * S], 8, 6);
        antPivot.add(makeMesh(`antenna_scape_${side}`, scapeGeo, matJoint));
        scapeGeo.dispose();
        for (let k = 0; k < 3; k++) {
            const lamGeo = makeRoundedBox(0.055 * S, 0.014 * S, 0.024 * S, 0.005 * S, 1, 2.2);
            const lam = makeMesh(`antenna_club_${side}_${k}`, lamGeo, matMandible);
            lam.position.set(sgn * (0.23 - k * 0.012) * S, (0.07 + k * 0.008) * S, (0.19 + k * 0.026) * S);
            lam.rotation.y = sgn * 0.35;
            antPivot.add(lam);
            lamGeo.dispose();
        }
    }

    const legSpecs = [
        { idx: 1, z: L.frontLegZ, yaw: 38, coxaX: 0.26 * S, kneeX: 0.54 * S, kneeY: 0.10 * S, footX: 0.68 * S, footZOff: 0.28 * S },
        { idx: 2, z: L.midLegZ, yaw: 4, coxaX: 0.30 * S, kneeX: 0.62 * S, kneeY: 0.08 * S, footX: 0.76 * S, footZOff: 0.02 * S },
        { idx: 3, z: L.rearLegZ, yaw: -36, coxaX: 0.27 * S, kneeX: 0.58 * S, kneeY: 0.09 * S, footX: 0.72 * S, footZOff: -0.28 * S }
    ];
    let measuredFrontLegLen = 0.56 * S;
    let measuredRearLegLen = 0.58 * S;

    for (const ls of legSpecs) {
        const sl = torsoSpec.evalAtZ(Math.max(-L.halfL * 0.8, Math.min(L.halfL * 0.8, ls.z)));
        const coxaY = sl.cy - sl.ry * 0.35;
        const footY = -L.hipY + 0.024 * S;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = buildMechanicalLeg(`leg_${side}${ls.idx}`, bodyPivot, {
                coxaPos: [sgn * ls.coxaX, coxaY, ls.z],
                kneePos: [sgn * ls.kneeX, coxaY + ls.kneeY, ls.z + ls.footZOff * 0.52],
                footPos: [sgn * ls.footX, footY, ls.z + ls.footZOff],
                yawDeg: sgn * ls.yaw,
                includeFemurPivot: true,
                includeAnklePivot: false,
                coxaLimitsDeg: { y: [-24, 24] },
                femurLimitsDeg: { z: [-32, 32] },
                kneeLimitsDeg: { z: [-45, 35] }
            });
            if (ls.idx === 1 && side === 'l') measuredFrontLegLen = leg.legLength;
            if (ls.idx === 3 && side === 'l') measuredRearLegLen = leg.legLength;

            const coxaCapGeo = makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, scaleX: 1.15, scaleY: 0.9, scaleZ: 1.05 });
            leg.coxaPivot.add(makeMesh(`coxa_cap_${side}${ls.idx}`, coxaCapGeo, matJoint));
            coxaCapGeo.dispose();

            const fMid = [leg.femurEndLocal[0] * 0.5, leg.femurEndLocal[1] * 0.5 + 0.03 * S, leg.femurEndLocal[2] * 0.5];
            const femurGeo = makeTaperedTube([[0, 0, 0], fMid, leg.femurEndLocal], [0.052 * S, 0.062 * S, 0.040 * S], 8, 7, { profile: 'd_trim' });
            leg.femurHost.add(makeMesh(`femur_seg_${side}${ls.idx}`, femurGeo, matPronotum));
            femurGeo.dispose();

            const kneeCapGeo = makeSmoothBlob(0.044 * S, { wSeg: 8, hSeg: 6 });
            leg.kneePivot.add(makeMesh(`knee_knuckle_${side}${ls.idx}`, kneeCapGeo, matJoint));
            kneeCapGeo.dispose();

            const tEnd = leg.footEndLocal;
            const tMid = [tEnd[0] * 0.52, tEnd[1] * 0.48, tEnd[2] * 0.52];
            const tibiaGeo = makeTaperedTube([[0, 0, 0], tMid, [tEnd[0], tEnd[1] + 0.025 * S, tEnd[2]]], [0.038 * S, 0.032 * S, 0.020 * S], 8, 7);
            leg.kneePivot.add(makeMesh(`tibia_seg_${side}${ls.idx}`, tibiaGeo, matCarapace));
            tibiaGeo.dispose();

            for (let sp = 0; sp < 2; sp++) {
                const frac = 0.36 + sp * 0.28;
                const spBase = [tEnd[0] * frac, tEnd[1] * frac, tEnd[2] * frac];
                const spTip = [spBase[0] + sgn * 0.045 * S, spBase[1] - 0.022 * S, spBase[2]];
                makeStrutBetween(`tibia_spur_${side}${ls.idx}_${sp}`, spBase, spTip, [0.011 * S, 0.004 * S], matMandible, { parent: leg.kneePivot, embed: 0.008 * S, radialSeg: 5 });
            }

            const footPadGeo = makeRoundedBox(0.058 * S, 0.034 * S, 0.072 * S, 0.012 * S, 1, 2.3);
            const footPad = makeMesh(`tarsus_pad_${side}${ls.idx}`, footPadGeo, matJoint);
            footPad.position.set(tEnd[0], tEnd[1] - 0.004 * S, tEnd[2]);
            leg.kneePivot.add(footPad);
            footPadGeo.dispose();

            for (const cSgn of [-1, 1]) {
                const cBase = [tEnd[0] + cSgn * 0.018 * S, tEnd[1], tEnd[2] + 0.016 * S];
                const cTip = [tEnd[0] + cSgn * 0.038 * S, tEnd[1] - 0.016 * S, tEnd[2] + 0.052 * S];
                makeStrutBetween(`tarsal_claw_${side}${ls.idx}_${cSgn > 0 ? 'a' : 'b'}`, cBase, cTip, [0.008 * S, 0.003 * S], matMandible, { parent: leg.kneePivot, embed: 0.006 * S, radialSeg: 5 });
            }
        }
    }

    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    if (carapaceTier >= 2) {
        const saddleGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.20 * S, L.saddleZ + 0.20 * S, {
            thickness: 0.026 * S, clearance: 0.016 * S, spanAngleDeg: 108
        });
        bodyPivot.add(markNamedPart(makeMesh('stag_saddle_pad', saddleGeo, matLeather)));
        saddleGeo.dispose();

        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.19 * S, 0, 0.048 * S);
        const cantleGeo = makeRoundedBox(0.28 * S, 0.10 * S, 0.055 * S, 0.022 * S, 2, 2.3);
        const cantle = makeMesh('saddle_cantle', cantleGeo, matLeather);
        cantle.position.set(cantlePt[0], cantlePt[1], cantlePt[2]);
        cantle.rotation.x = -0.28;
        bodyPivot.add(cantle);
        cantleGeo.dispose();

        const pommelPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.19 * S, 0, 0.042 * S);
        const pommelGeo = makeRoundedBox(0.22 * S, 0.075 * S, 0.05 * S, 0.018 * S, 2, 2.3);
        const pommel = makeMesh('saddle_pommel', pommelGeo, matBrass);
        pommel.position.set(pommelPt[0], pommelPt[1], pommelPt[2]);
        pommel.rotation.x = 0.22;
        bodyPivot.add(pommel);
        pommelGeo.dispose();

        buildSaddleBedroll('stag_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matBrass }, {
            scale: S, zCenter: L.saddleZ - 0.28 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        const bagFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.06 * S, Math.PI * 0.44, 0.055 * S);
        const bagGeo = makeRoundedBox(0.11 * S, 0.16 * S, 0.22 * S, 0.028 * S, 2, 2.3);
        const bagL = makeMesh('explorer_satchel_l', bagGeo, matLeather);
        bagL.position.set(...bagFrame.pos);
        bagL.rotation.set(...bagFrame.rotLongitudinal);
        bodyPivot.add(bagL);
        bagGeo.dispose();

        const claspGeo = makeRoundedBox(0.024 * S, 0.042 * S, 0.042 * S, 0.006 * S, 1, 2.2);
        const clasp = makeMesh('satchel_clasp_l', claspGeo, matBrass);
        clasp.position.set(bagFrame.pos[0] + 0.052 * S, bagFrame.pos[1] + 0.01 * S, bagFrame.pos[2]);
        bodyPivot.add(clasp);
        claspGeo.dispose();

        const lanternHookPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.16 * S, -Math.PI * 0.42, 0.045 * S);
        const lanPivot = markNamedPart(mountPivotAtLocal('lantern_r_pivot', bodyPivot, lanternHookPt, {
            role: 'lantern_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 25], z: [-25, 25] }
        }));
        const lanGroup = makeGroup('lantern_body_r');
        const lanCapGeo = makeLatheProfile([[0, 0], [0.055 * S, -0.025 * S], [0.048 * S, -0.045 * S], [0, -0.045 * S]], 8);
        lanGroup.add(makeMesh('lantern_cap_r', lanCapGeo, matBrass));
        lanCapGeo.dispose();
        const lanCoreGeo = makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, scaleY: 1.35 });
        const lanCore = makeMesh('lantern_glow_r', lanCoreGeo, matGlow);
        lanCore.position.set(0, -0.095 * S, 0);
        lanGroup.add(lanCore);
        lanCoreGeo.dispose();
        const lanBaseGeo = makeLatheProfile([[0, -0.145 * S], [0.048 * S, -0.145 * S], [0.052 * S, -0.165 * S], [0, -0.165 * S]], 8);
        lanGroup.add(makeMesh('lantern_base_r', lanBaseGeo, matBrass));
        lanBaseGeo.dispose();
        lanPivot.add(lanGroup);
    }

    if (carapaceTier >= 3) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const podFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.18 * S, sgn * Math.PI * 0.36, 0.04 * S);
            const podGeo = makeRoundedBox(0.095 * S, 0.12 * S, 0.19 * S, 0.024 * S, 2, 2.3);
            const pod = makeMesh(`war_armor_pod_${side}`, podGeo, matBrass);
            pod.position.set(...podFrame.pos);
            pod.rotation.set(...podFrame.rotLongitudinal);
            pod.rotation.z += (rand() - 0.5) * 0.04;
            bodyPivot.add(pod);
            podGeo.dispose();
        }
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, carapaceTier >= 2 ? 0.048 * S : 0.025 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, 0.13 * S, L.headLen * 0.25], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, 0.01 * S, L.headLen * 0.85], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('saddlebag_l', bodyPivot, [sMid.rx + 0.05 * S, sMid.cy + 0.02 * S, L.saddleZ - 0.06 * S], [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('saddlebag_r', bodyPivot, [-(sMid.rx + 0.05 * S), sMid.cy + 0.02 * S, L.saddleZ - 0.06 * S], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([abdomenMesh, pronotumMesh], { name: 'col_stag_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_stag_head', type: 'box', parentNode: headPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((measuredFrontLegLen + measuredRearLegLen) * 0.5).toFixed(4)),
            frontLegLength: Number(measuredFrontLegLen.toFixed(4)),
            rearLegLength: Number(measuredRearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontLegZ - L.rearLegZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            stridePhaseCount: 6
        }
    });
}