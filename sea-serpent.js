// Asset: sea_serpent | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2C aquatic_flyer) | Rig: aquatic_flyer | Pivot: center
// Sinuous abyssal sea serpent with sculpted neck, articulated fins, ribbon tail, and sunken brass shackle asymmetry.

export const meta = {
    id: 'sea_serpent',
    name: 'Abyssal Sea Serpent',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'serpentine_leviathan', 'bioluminescent_crest'],
    sceneTags: ['aquatic', 'sea_serpent', 'leviathan', 'underwater', 'dragon', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_abyss', options: ['emerald_abyss', 'coral_emperor', 'midnight_trench'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.45, min: 1.20, max: 1.75, step: 0.15 },
        finSpan: { type: 'number', group: 'proportion', default: 0.50, min: 0.36, max: 0.64, step: 0.06 },
        crestStyle: { type: 'select', group: 'structure', default: 'crowned_frill', options: ['crowned_frill', 'horned_mane', 'sleek_fin'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Sea Serpent',
            values: { colorway: 'emerald_abyss', accentColor: '', bodyLength: 1.45, finSpan: 0.50, crestStyle: 'crowned_frill', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Reef Dart Serpent',
            values: { colorway: 'coral_emperor', accentColor: '', bodyLength: 1.20, finSpan: 0.36, crestStyle: 'sleek_fin', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Elder Trench Wyrm',
            values: { colorway: 'midnight_trench', accentColor: '', bodyLength: 1.75, finSpan: 0.64, crestStyle: 'horned_mane', nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Bioluminescent Surge',
            values: { colorway: 'emerald_abyss', accentColor: '#00E5FF', bodyLength: 1.50, finSpan: 0.52, crestStyle: 'crowned_frill', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Horned Coral Sovereign',
            values: { colorway: 'coral_emperor', accentColor: '#FF9E2C', bodyLength: 1.60, finSpan: 0.58, crestStyle: 'horned_mane', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['sunken_coral_arch', 'abyssal_angler_fish', 'nautilus_rider_saddle', 'bioluminescent_kelp_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        createCreatureTorsoSpec, buildCreatureNeck, makeCreatureHeadLoft,
        evalCreatureHeadPoint, buildCreatureFacialFeatures, buildCreatureFin,
        buildCreatureTail, makeTaperedTube, makeCurvedPatch, makeRoundedBox,
        makeSmoothBlob, makeFaceted, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_abyss', 'coral_emperor', 'midnight_trench'], 'emerald_abyss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.20, 1.75, 1.45);
    const finSpan = clamp(options.finSpan, 0.36, 0.64, 0.50);
    const crestStyle = pick(options.crestStyle, ['crowned_frill', 'horned_mane', 'sleek_fin'], 'crowned_frill');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, finSpan, crestStyle, nightMode, scale: S });

    const PALETTES = {
        emerald_abyss: { body: '#1A5E63', belly: '#8FC7BA', fin: '#2FA39A', horn: '#DFCFAF', coral: '#D96B52', glow: '#00E5FF' },
        coral_emperor: { body: '#C94A3E', belly: '#F5D6B3', fin: '#E89B3C', horn: '#EFE2C6', coral: '#3B8C7A', glow: '#FF9E2C' },
        midnight_trench: { body: '#242954', belly: '#6E78A8', fin: '#484D8F', horn: '#C7D2E0', coral: '#A64D79', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_abyss;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.21 * S,
        chestRy: 0.24 * S,
        neckH: 0.44 * S,
        neckFwd: 0.26 * S,
        headLen: 0.44 * S,
        craniumW: 0.27 * S,
        craniumH: 0.23 * S,
        snoutW: 0.19 * S,
        snoutH: 0.14 * S,
        finSpan: finSpan * S,
        tailLen: (0.86 + (bodyLength - 1.20) * 0.28) * S,
        rTailMid: 0.092 * S,
        rTailTip: 0.028 * S
    });

    const matBody = makeMat('mat_serpent_body', 'organic_skin', {
        color: pal.body, roughness: 0.38, metalness: 0.06, microKind: 'scales'
    });
    const matBelly = makeMat('mat_serpent_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matFin = makeMat('mat_serpent_fin', 'secondary_trim', {
        color: pal.fin, roughness: 0.52, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matHorn = makeMat('mat_serpent_horn', 'stone_mineral', {
        color: pal.horn, roughness: 0.72, metalness: 0.03, microKind: 'horn_bone'
    });
    const matBrass = makeMat('mat_serpent_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matCoral = makeMat('mat_serpent_coral', 'stone_mineral', {
        color: pal.coral, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matGlow = makeMat('mat_serpent_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matSealDecal = makeCanvasDecal('mat_serpent_seal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#3B2814';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F0C66B';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.38, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.24);
        ctx.lineTo(cx + w * 0.18, cy);
        ctx.lineTo(cx, cy + h * 0.24);
        ctx.lineTo(cx - w * 0.18, cy);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.07, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.35, dayEmissive: glowHex, dayEmissiveIntensity: 0.2, nightEmissive: glowHex, nightEmissiveIntensity: 0.9, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_abyss;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_serpent_body) matByName.mat_serpent_body.color.set(p.body);
        if (matByName.mat_serpent_belly) matByName.mat_serpent_belly.color.set(p.belly);
        if (matByName.mat_serpent_fin) matByName.mat_serpent_fin.color.set(p.fin);
        if (matByName.mat_serpent_horn) matByName.mat_serpent_horn.color.set(p.horn);
        if (matByName.mat_serpent_coral) matByName.mat_serpent_coral.color.set(p.coral);
        if (matByName.mat_serpent_glow) {
            matByName.mat_serpent_glow.color.set(g);
            setDayEmissive(matByName.mat_serpent_glow, g, 0.45);
            setNightEmissive(matByName.mat_serpent_glow, g, 1.65);
        }
        if (matByName.mat_serpent_seal) {
            setDayEmissive(matByName.mat_serpent_seal, g, 0.2);
            setNightEmissive(matByName.mat_serpent_seal, g, 0.9);
        }
    });

    // 1. Primary Root & Hydrodynamic Serpentine Torso
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-25, 25] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.80, 0.68, 0.05 * S, {
        dorsalRidge: 0.14, sternalKeel: 0.12, bellyFlat: 0.10
    });
    const torsoMesh = markNamedPart(makeMesh('serpent_torso', torsoSpec.makeTorsoGeo(), matBody));
    bodyPivot.add(torsoMesh);

    // Segmented Ventral Belly Scutes
    const scuteCount = 7;
    for (let i = 0; i < scuteCount; i++) {
        const u = i / (scuteCount - 1);
        const z = L.halfL * (0.58 - u * 1.18);
        const slice = torsoSpec.evalAtZ(z);
        const scuteW = slice.rx * 1.38;
        const scuteL = (L.len * 0.66) / scuteCount * 1.12;
        const scuteGeo = makeCurvedPatch(scuteW, scuteL, 0.012 * S, 1 / Math.max(0.08, slice.rx * 1.04), 0, { oval: 0.82 });
        const scute = makeMesh(`serpent_belly_scute_${i}`, scuteGeo, matBelly);
        scute.rotation.x = Math.PI * 0.5 + 0.06;
        scute.position.set(0, slice.botY + 0.002 * S, z);
        bodyPivot.add(scute);
        scuteGeo.dispose();
    }

    // Flush Crescent Gill Slits (Operculum) & Bioluminescent Flank Photophores
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let g = 0; g < 3; g++) {
            const zGill = L.halfL * (0.56 - g * 0.11);
            const gPt = torsoSpec.evalSurfaceAt(zGill, sgn * (94 * Math.PI / 180), 0.004 * S);
            const gillScale = 1 - g * 0.14;
            const gillGeo = makeTaperedTube(
                [[0, 0.072 * gillScale * S, 0.018 * S], [sgn * 0.012 * S, 0, 0], [0, -0.072 * gillScale * S, 0.018 * S]],
                [0.008 * S, 0.014 * S, 0.008 * S],
                8, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] }
            );
            const gill = makeMesh(`serpent_gill_${tag}_${g}`, gillGeo, matFin);
            gill.position.set(gPt[0], gPt[1], gPt[2]);
            bodyPivot.add(gill);
            gillGeo.dispose();
        }
        for (let p = 0; p < 4; p++) {
            const zPhoto = L.halfL * (0.28 - p * 0.30);
            const pPt = torsoSpec.evalSurfaceAt(zPhoto, sgn * (76 * Math.PI / 180), -0.002 * S);
            const rPhoto = (0.022 - p * 0.0025) * S;
            const photo = makeMesh(`serpent_photophore_${tag}_${p}`, makeFaceted(new THREE.OctahedronGeometry(rPhoto, 0)), matGlow, false);
            photo.scale.set(0.65, 0.72, 1.35);
            photo.position.set(pPt[0], pPt[1], pPt[2]);
            bodyPivot.add(photo);
        }
    }

    // Hero Asymmetry 1: Left-Shoulder Barnacle & Coral Growth Cluster
    const coralFrame = torsoSpec.evalSurfaceFrameAt(L.halfL * 0.18, 48 * Math.PI / 180, -0.008 * S);
    const coralCluster = makeMesh('serpent_asym_coral_base', makeSmoothBlob(0.052 * S, { scaleX: 1.15, scaleY: 0.65, scaleZ: 1.25, amp: 0.16, seed: 41 }), matCoral);
    coralCluster.position.set(coralFrame.pos[0], coralFrame.pos[1], coralFrame.pos[2]);
    coralCluster.rotation.set(0.18, 0.35, -0.58);
    bodyPivot.add(coralCluster);
    for (let c = 0; c < 3; c++) {
        const ang = (c - 1) * 0.48 + (rand() - 0.5) * 0.12;
        const cPt = torsoSpec.evalSurfaceAt(L.halfL * (0.14 + c * 0.06), (42 + c * 10) * Math.PI / 180, 0.012 * S);
        const branchGeo = makeTaperedTube(
            [[0, -0.015 * S, 0], [0.018 * S, 0.045 * S, ang * 0.025 * S], [0.032 * S, 0.088 * S, ang * 0.04 * S]],
            [0.018 * S, 0.014 * S, 0.008 * S], 6, 6
        );
        const branch = makeMesh(`serpent_asym_coral_branch_${c}`, branchGeo, matCoral);
        branch.position.set(cPt[0], cPt[1], cPt[2]);
        bodyPivot.add(branch);
        branchGeo.dispose();
    }

    // 2. Sculpted Skinned Serpent Neck
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matBody, {
        scale: S,
        zNeck: L.halfL * 0.80,
        embedChest: 0.06 * S,
        embedHead: 0.04 * S,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.58,
        rMid: L.chestRy * 0.46,
        rTip: L.chestRy * 0.40,
        aspect: 1.12,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        boneCount: 3,
        name: 'serpent_neck',
        pivotName: 'neck_pivot',
        bonePrefix: 'neck'
    });
    markNamedPart(neckRes.neckPivot);

    // Ventral Throat Scutes & Dorsal Neck Spines
    for (let i = 0; i < 4; i++) {
        const u = 0.18 + i * 0.21;
        const throat = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.004 * S);
        const scuteGeo = makeRoundedBox(throat.radius * 1.45, 0.024 * S, 0.065 * S, 0.008 * S, 2);
        const scute = makeMesh(`serpent_throat_scute_${i}`, scuteGeo, matBelly);
        scute.position.set(throat.localPos[0], throat.localPos[1], throat.localPos[2]);
        scute.rotation.x = throat.rotX;
        throat.bone.add(scute);
        scuteGeo.dispose();

        const dorsal = neckRes.evalNeckAt(u, 0.006 * S);
        const spineGeo = makeTaperedTube(
            [[0, -0.015 * S, 0], [0, 0.045 * S, -0.028 * S], [0, 0.095 * S, -0.075 * S]],
            [0.018 * S, 0.012 * S, 0.004 * S], 6, 6, { profile: 'd_trim', normalHint: [0, 1, 0] }
        );
        const spine = makeMesh(`serpent_neck_spine_${i}`, spineGeo, i % 2 === 0 ? matFin : matHorn);
        spine.position.set(dorsal.localPos[0], dorsal.localPos[1], dorsal.localPos[2]);
        dorsal.bone.add(spine);
        spineGeo.dispose();
    }

    // Hero Asymmetry 2: Sunken Brass Shackle Collar & Right-Side Broken Anchor Chain
    const collarSample = neckRes.evalNeckSurfaceAt(0.32, 0, 0);
    const rCollar = collarSample.radius * 1.16;
    const collarPts = [];
    for (let k = 0; k < 14; k++) {
        const a = (k / 14) * Math.PI * 2;
        collarPts.push([Math.cos(a) * rCollar, 0, Math.sin(a) * rCollar * 1.08]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.020 * S, 18, 8, { closed: true });
    const collarMesh = markNamedPart(makeMesh('serpent_brass_collar', collarGeo, matBrass));
    collarMesh.position.set(0, 0.03 * S, 0);
    collarMesh.rotation.x = 0.52;
    collarSample.bone.add(collarMesh);
    collarGeo.dispose();

    // Brass Medallion + Surface Decal on Front of Shackle Collar
    const medSample = neckRes.evalNeckSurfaceAt(0.32, Math.PI, 0.026 * S);
    const medGeo = makeRoundedBox(0.088 * S, 0.088 * S, 0.024 * S, 0.032 * S, 2);
    const medMesh = makeMesh('serpent_collar_medallion', medGeo, matBrass);
    medMesh.position.set(medSample.localPos[0], medSample.localPos[1], medSample.localPos[2]);
    medMesh.rotation.x = medSample.rotX;
    medSample.bone.add(medMesh);
    medGeo.dispose();
    mountSurfaceDecal('serpent_collar_seal', medMesh, matSealDecal, [0.068 * S, 0.068 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: medMesh
    });

    // Broken Anchor Chain Links Hanging Asymmetrically on Right (-X) Side
    const chainSample = neckRes.evalNeckSurfaceAt(0.30, -Math.PI * 0.5, 0.028 * S);
    for (let lk = 0; lk < 3; lk++) {
        const linkPts = [
            [-0.016 * S, 0.024 * S, 0], [0.016 * S, 0.024 * S, 0],
            [0.016 * S, -0.024 * S, 0], [-0.016 * S, -0.024 * S, 0]
        ];
        const linkGeo = makeTaperedTube(linkPts, 0.009 * S, 10, 6, { closed: true });
        const link = makeMesh(`serpent_broken_chain_${lk}`, linkGeo, matBrass);
        link.position.set(
            chainSample.localPos[0] - 0.015 * S - lk * 0.014 * S,
            chainSample.localPos[1] - lk * 0.044 * S,
            chainSample.localPos[2] - lk * 0.016 * S
        );
        link.rotation.set(0.18 * lk, lk % 2 === 0 ? 0.25 : 1.55, -0.22);
        chainSample.bone.add(link);
        linkGeo.dispose();
    }

    // 3. Draconic-Abyssal Serpent Head & Articulated Jaw
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, neckRes.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-40, 40], z: [-20, 20] }
    }));
    const headSpec = {
        headProfile: 'abyssal_predator',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.025 * S,
        browRidge: 0.18,
        cheekboneFlare: 0.14
    };
    const headMesh = markNamedPart(makeMesh('serpent_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);
    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matBody, trim: matFin, horn: matHorn
    }, {
        archetypeRole: 'abyssal_predator', irisColor: glowHex, pupilShape: 'slit', jawOpenRatio: 0.22, fangPairs: 3
    });

    // Flowing Snout Whiskers & Embedded Chin Barbels (>= 0.028 * S embed)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wAnchor = evalCreatureHeadPoint(headSpec, 0.72, sgn * 82, -0.026 * S);
        const whiskerGeo = makeTaperedTube([
            [wAnchor[0], wAnchor[1], wAnchor[2]],
            [wAnchor[0] + sgn * 0.09 * S, wAnchor[1] - 0.02 * S, wAnchor[2] + 0.04 * S],
            [wAnchor[0] + sgn * 0.17 * S, wAnchor[1] - 0.08 * S, wAnchor[2] - 0.08 * S],
            [wAnchor[0] + sgn * 0.13 * S, wAnchor[1] - 0.14 * S, wAnchor[2] - 0.22 * S]
        ], [0.014 * S, 0.010 * S, 0.007 * S, 0.003 * S], 12, 6);
        headPivot.add(makeMesh(`serpent_whisker_${tag}`, whiskerGeo, matFin));
        whiskerGeo.dispose();

        const jawHost = face?.jawHost || headPivot;
        const barbelGeo = makeTaperedTube([
            [sgn * 0.034 * S, 0.018 * S, 0.16 * S],
            [sgn * 0.048 * S, -0.032 * S, 0.13 * S],
            [sgn * 0.056 * S, -0.085 * S, 0.06 * S]
        ], [0.011 * S, 0.008 * S, 0.003 * S], 8, 6);
        jawHost.add(makeMesh(`serpent_chin_barbel_${tag}`, barbelGeo, matBelly));
        barbelGeo.dispose();
    }

    // Structure Knob: Crest / Horn / Frill Silhouettes
    if (crestStyle === 'crowned_frill') {
        const crownPt = evalCreatureHeadPoint(headSpec, 0.28, 0, -0.012 * S);
        const crownBaseGeo = makeTaperedTube([
            [0, crownPt[1] - 0.01 * S, crownPt[2] + 0.04 * S],
            [0, crownPt[1] + 0.06 * S, crownPt[2] - 0.03 * S],
            [0, crownPt[1] + 0.11 * S, crownPt[2] - 0.14 * S]
        ], [0.022 * S, 0.016 * S, 0.006 * S], 8, 6);
        headPivot.add(makeMesh('serpent_crown_stalk', crownBaseGeo, matBrass));
        crownBaseGeo.dispose();

        const crownGem = makeMesh('serpent_crown_orb', makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)), matGlow, false);
        crownGem.position.set(0, crownPt[1] + 0.09 * S, crownPt[2] - 0.01 * S);
        headPivot.add(crownGem);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const fPt = evalCreatureHeadPoint(headSpec, 0.16, sgn * 74, -0.018 * S);
            const frillGeo = makeCurvedPatch(0.18 * S, 0.22 * S, 0.014 * S, sgn * 2.2, 0.8, { oval: 0.72 });
            const frill = markNamedPart(makeMesh(`serpent_ear_frill_${tag}`, frillGeo, matFin));
            frill.position.set(fPt[0] + sgn * 0.055 * S, fPt[1] + 0.04 * S, fPt[2] - 0.07 * S);
            frill.rotation.set(0.28, sgn * 0.65, -sgn * 0.35);
            headPivot.add(frill);
            frillGeo.dispose();

            for (let r = 0; r < 3; r++) {
                const rayGeo = makeTaperedTube([
                    [fPt[0], fPt[1], fPt[2]],
                    [fPt[0] + sgn * (0.09 + r * 0.025) * S, fPt[1] + (0.09 - r * 0.055) * S, fPt[2] - (0.09 + r * 0.02) * S]
                ], [0.010 * S, 0.004 * S], 6, 5);
                headPivot.add(makeMesh(`serpent_frill_ray_${tag}_${r}`, rayGeo, matGlow, false));
                rayGeo.dispose();
            }
        }
    } else if (crestStyle === 'horned_mane') {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const hPt = evalCreatureHeadPoint(headSpec, 0.22, sgn * 38, -0.020 * S);
            const hornGeo = makeTaperedTube([
                [hPt[0], hPt[1], hPt[2]],
                [hPt[0] + sgn * 0.06 * S, hPt[1] + 0.08 * S, hPt[2] - 0.09 * S],
                [hPt[0] + sgn * 0.11 * S, hPt[1] + 0.14 * S, hPt[2] - 0.22 * S],
                [hPt[0] + sgn * 0.08 * S, hPt[1] + 0.21 * S, hPt[2] - 0.31 * S]
            ], [0.028 * S, 0.021 * S, 0.013 * S, 0.004 * S], 12, 8);
            headPivot.add(markNamedPart(makeMesh(`serpent_dragon_horn_${tag}`, hornGeo, matHorn)));
            hornGeo.dispose();

            const ringPts = [];
            for (let k = 0; k < 10; k++) {
                const a = (k / 10) * Math.PI * 2;
                ringPts.push([Math.cos(a) * 0.026 * S, Math.sin(a) * 0.026 * S, 0]);
            }
            const ringGeo = makeTaperedTube(ringPts, 0.007 * S, 10, 6, { closed: true });
            const ring = makeMesh(`serpent_horn_ring_${tag}`, ringGeo, matBrass);
            ring.position.set(hPt[0] + sgn * 0.03 * S, hPt[1] + 0.04 * S, hPt[2] - 0.045 * S);
            ring.rotation.set(-0.68, sgn * 0.35, 0);
            headPivot.add(ring);
            ringGeo.dispose();
        }
        const manePt = evalCreatureHeadPoint(headSpec, 0.12, 0, -0.015 * S);
        const maneGeo = makeTaperedTube([
            [0, manePt[1], manePt[2] + 0.04 * S],
            [0, manePt[1] + 0.09 * S, manePt[2] - 0.08 * S],
            [0, manePt[1] + 0.05 * S, manePt[2] - 0.22 * S]
        ], [0.024 * S, 0.018 * S, 0.006 * S], 10, 6, { profile: 'ribbon', aspect: 1.65, normalHint: [0, 1, 0] });
        headPivot.add(makeMesh('serpent_occipital_mane', maneGeo, matFin));
        maneGeo.dispose();
    } else {
        const keelPt = evalCreatureHeadPoint(headSpec, 0.40, 0, -0.012 * S);
        const keelGeo = makeTaperedTube([
            [0, keelPt[1], keelPt[2] + 0.08 * S],
            [0, keelPt[1] + 0.045 * S, keelPt[2] - 0.06 * S],
            [0, keelPt[1] + 0.02 * S, keelPt[2] - 0.20 * S]
        ], [0.014 * S, 0.018 * S, 0.005 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
        headPivot.add(makeMesh('serpent_sleek_keel', keelGeo, matFin));
        keelGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cPt = evalCreatureHeadPoint(headSpec, 0.22, sgn * 84, -0.012 * S);
            const cheekFinGeo = makeTaperedTube([
                [cPt[0], cPt[1], cPt[2] + 0.02 * S],
                [cPt[0] + sgn * 0.05 * S, cPt[1] - 0.01 * S, cPt[2] - 0.14 * S]
            ], [0.014 * S, 0.004 * S], 6, 5, { profile: 'd_trim', normalHint: [sgn, 0, 0] });
            headPivot.add(makeMesh(`serpent_cheek_fin_${tag}`, cheekFinGeo, matFin));
            cheekFinGeo.dispose();
        }
    }

    // 4. Dorsal Crest Fin, Articulated Pectoral Fins & Pelvic Stabilizers
    buildCreatureFin('serpent_dorsal_fin', torsoSpec, matFin, {
        scale: S, placement: 'dorsal', zStart: L.halfL * 0.60, zEnd: -L.halfL * 0.66,
        finSpan: L.finSpan * 0.72, sweepBack: 0.26 * S, rayCount: 6, rayMat: matGlow, parent: bodyPivot
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pecPt = torsoSpec.evalSurfaceAt(L.halfL * 0.36, sgn * (108 * Math.PI / 180), -0.022 * S);
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, pecPt, {
            role: 'pectoral_fin', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-32, 32], z: [-28, 28] }
        }));
        buildCreatureFin(`serpent_pectoral_${side}`, null, matFin, {
            scale: S, placement: `pectoral_${side}`, zStart: 0.13 * S, zEnd: -0.14 * S,
            finSpan: L.finSpan, sweepBack: 0.22 * S, rayCount: 4, rayMat: matBody, parent: finPivot
        });

        const pelvPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.42, sgn * (116 * Math.PI / 180), -0.016 * S);
        const pelvGroup = buildCreatureFin(`serpent_pelvic_${side}`, null, matFin, {
            scale: S, placement: `pectoral_${side}`, zStart: 0.07 * S, zEnd: -0.08 * S,
            finSpan: L.finSpan * 0.46, sweepBack: 0.14 * S, rayCount: 3, rayMat: matBody, parent: bodyPivot
        });
        if (pelvGroup) pelvGroup.position.set(pelvPt[0], pelvPt[1], pelvPt[2]);
    }

    // 5. Long Serpentine Ribbon Tail & Caudal Fluke
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S, style: 'ribbon_vertical', name: 'serpent_tail',
        length: L.tailLen, rMid: L.rTailMid, rTip: L.rTailTip,
        aspect: 1.38, boneCount: 4, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (let i = 0; i < tailRes.bones.length; i++) {
        const b = tailRes.bones[i];
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-38, 38] } });
        if (i < tailRes.bones.length - 1) {
            const ridgeGeo = makeTaperedTube(
                [[0, 0.045 * S, 0.02 * S], [0, 0.105 * (1 - i * 0.16) * S, -0.08 * S], [0, 0.06 * (1 - i * 0.18) * S, -0.16 * S]],
                [0.014 * S, 0.010 * S, 0.004 * S], 6, 5, { profile: 'd_trim', normalHint: [0, 1, 0] }
            );
            b.add(makeMesh(`serpent_tail_crest_${i}`, ridgeGeo, matFin));
            ridgeGeo.dispose();
        }
    }

    buildCreatureFin('serpent_caudal_fluke', null, matFin, {
        scale: S, placement: 'caudal', zStart: 0.14 * S, zEnd: -0.14 * S,
        finSpan: L.finSpan * 0.85, sweepBack: 0.30 * S, embed: 0.03 * S,
        rayCount: 5, rayMat: matGlow, parent: tailRes.tipBone
    });

    // 6. Standard Sockets & Analytical Colliders
    addSocket('head_top', headPivot, [0, L.craniumH * 0.62, 0.06 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.04 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });
    const saddleSlice = torsoSpec.evalAtZ(0.06 * S);
    addSocket('saddle_seat', bodyPivot, [0, saddleSlice.topY, 0.06 * S], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider(torsoMesh, { name: 'col_serpent_torso', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider(headMesh, { name: 'col_serpent_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });
    addAutoCollider(tailRes.mesh, { name: 'col_serpent_tail', type: 'capsule', axis: 'z', parentNode: tailRes.tailPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            tailLength: Number(L.tailLen.toFixed(4)),
            neckLength: Number(L.neckH.toFixed(4))
        }
    });
}