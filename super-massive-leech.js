// Asset: super_massive_leech | Pack: underwater | OpenPoly3D V1.0 Recipe
// Massive abyssal segmented leech with tri-jaw circular oral sucker, ocelli crescent, and caudal anchor disc.

export const meta = {
    id: 'super_massive_leech',
    name: 'Super Massive Leech',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'abyssal_predator', 'bioluminescent_glands'],
    sceneTags: ['aquatic', 'leech', 'leviathan', 'monster', 'swamp', 'abyssal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bog_crimson', options: ['bog_crimson', 'abyssal_sludge', 'toxic_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 2.40, min: 1.90, max: 3.00, step: 0.10 },
        girthScale: { type: 'number', group: 'proportion', default: 1.00, min: 0.80, max: 1.28, step: 0.04 },
        dorsalStyle: { type: 'select', group: 'structure', default: 'pustule_sacs', options: ['pustule_sacs', 'chitin_spines', 'smooth_annuli'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Bog Titan', values: { colorway: 'bog_crimson', accentColor: '', bodyLength: 2.40, girthScale: 1.00, dorsalStyle: 'pustule_sacs', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Juvenile Bloodworm', values: { colorway: 'abyssal_sludge', accentColor: '', bodyLength: 1.90, girthScale: 0.82, dorsalStyle: 'smooth_annuli', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Abyssal Maw', values: { colorway: 'bog_crimson', accentColor: '#FF3B6B', bodyLength: 3.00, girthScale: 1.24, dorsalStyle: 'chitin_spines', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Venom Glow Hunt', values: { colorway: 'toxic_jade', accentColor: '#00E5FF', bodyLength: 2.50, girthScale: 1.04, dorsalStyle: 'pustule_sacs', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Spined Marsh Leviathan', values: { colorway: 'abyssal_sludge', accentColor: '#FF9E2C', bodyLength: 2.70, girthScale: 0.92, dorsalStyle: 'chitin_spines', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['abyssal_leech_larva', 'swamp_harpoon_ballista', 'bioluminescent_marsh_pod', 'sunken_reed_skiff'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFin, buildCreatureTail,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bog_crimson', 'abyssal_sludge', 'toxic_jade'], 'bog_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.90, 3.00, 2.40);
    const girthScale = clamp(options.girthScale, 0.80, 1.28, 1.00);
    const dorsalStyle = pick(options.dorsalStyle, ['pustule_sacs', 'chitin_spines', 'smooth_annuli'], 'pustule_sacs');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, girthScale, dorsalStyle, nightMode, scale: S });

    const PALETTES = {
        bog_crimson: {
            body: '#3D1924', annuli: '#240E16', belly: '#8C4E5A', maw: '#6E1E32',
            tooth: '#EAE0C8', eye: '#12080C', metal: '#B88940', glow: '#FF3B6B'
        },
        abyssal_sludge: {
            body: '#222A36', annuli: '#141921', belly: '#5C6B7A', maw: '#4F2438',
            tooth: '#DFD8C4', eye: '#0A0D12', metal: '#8E99A6', glow: '#FF9E2C'
        },
        toxic_jade: {
            body: '#1B3B34', annuli: '#102420', belly: '#608F7D', maw: '#3D2136',
            tooth: '#E6E4CE', eye: '#091412', metal: '#C49A48', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.bog_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.44 * girthScale * S,
        chestRy: 0.34 * girthScale * S,
        headLen: 0.58 * S,
        rSucker: 0.31 * girthScale * S,
        rGullet: 0.14 * girthScale * S,
        rCaudal: 0.25 * girthScale * S,
        finSpan: 0.26 * girthScale * S,
        tailLen: 0.96 * S
    });

    const matBody = makeMat('mat_leech_body', 'organic_skin', {
        color: pal.body, roughness: 0.34, metalness: 0.04, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matAnnuli = makeMat('mat_leech_annuli', 'secondary_trim', {
        color: pal.annuli, roughness: 0.66, metalness: 0.02, microKind: 'leather'
    });
    const matBelly = makeMat('mat_leech_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02
    });
    const matMaw = makeMat('mat_leech_maw', 'organic_skin', {
        color: pal.maw, roughness: 0.24, metalness: 0.06
    });
    const matTooth = makeMat('mat_leech_tooth', 'stone_mineral', {
        color: pal.tooth, roughness: 0.72, metalness: 0.04, microKind: 'horn_bone'
    });
    const matEye = makeMat('mat_leech_eye', 'glass_clear', {
        color: pal.eye, roughness: 0.09, metalness: 0.18
    });
    const matMetal = makeMat('mat_leech_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.85
    });
    const matGlow = makeMat('mat_leech_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.70 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.70,
        nightUseAccent: true
    });

    const matCrownDecal = makeCanvasDecal('mat_leech_crown_mark', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = Math.max(4, w * 0.032);
        ctx.lineCap = 'round';
        for (let i = -2; i <= 2; i++) {
            const xOff = i * w * 0.11;
            ctx.beginPath();
            ctx.moveTo(cx + xOff * 0.45, cy - h * 0.30);
            ctx.quadraticCurveTo(cx + xOff * 1.15, cy, cx + xOff * 0.35, cy + h * 0.32);
            ctx.stroke();
        }
        ctx.fillStyle = pal.annuli;
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.04, w * 0.10, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.38, metalness: 0.04,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bog_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_leech_body) matByName.mat_leech_body.color.set(p.body);
        if (matByName.mat_leech_annuli) matByName.mat_leech_annuli.color.set(p.annuli);
        if (matByName.mat_leech_belly) matByName.mat_leech_belly.color.set(p.belly);
        if (matByName.mat_leech_maw) matByName.mat_leech_maw.color.set(p.maw);
        if (matByName.mat_leech_tooth) matByName.mat_leech_tooth.color.set(p.tooth);
        if (matByName.mat_leech_eye) matByName.mat_leech_eye.color.set(p.eye);
        if (matByName.mat_leech_metal) matByName.mat_leech_metal.color.set(p.metal);
        if (matByName.mat_leech_glow) {
            matByName.mat_leech_glow.color.set(g);
            setDayEmissive(matByName.mat_leech_glow, g, 0.38);
            setNightEmissive(matByName.mat_leech_glow, g, 1.70);
        }
        if (matByName.mat_leech_crown_mark) {
            setDayEmissive(matByName.mat_leech_crown_mark, g, 0.22);
            setNightEmissive(matByName.mat_leech_crown_mark, g, 0.95);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-35, 35], z: [-22, 22] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.94, 0.72, 0.06 * S, {
        dorsalRidge: 0.08, sternalKeel: 0.04, bellyFlat: 0.24
    });
    const torsoMesh = markNamedPart(makeMesh('leech_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 28, radialSeg: 18 }), matBody));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.32, L.len * 0.68, 0.014 * S, 1 / (sMid.rx * 1.12), 0, { oval: 0.88 });
    const bellyMesh = makeMesh('leech_belly_strip', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.004 * S, 0);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    const ringCount = 9;
    const zRingStart = L.halfL * 0.72;
    const zRingEnd = -L.halfL * 0.70;
    for (let i = 0; i < ringCount; i++) {
        const t = i / (ringCount - 1);
        const z = zRingStart + (zRingEnd - zRingStart) * t;
        const pts = [];
        const segs = 16;
        for (let k = 0; k < segs; k++) {
            const ang = (k / segs) * Math.PI * 2;
            pts.push(torsoSpec.evalSurfaceAt(z, ang, 0.004 * S));
        }
        const rRing = (0.024 + 0.010 * Math.sin(t * Math.PI)) * girthScale * S;
        const ringGeo = makeTaperedTube(pts, rRing, 16, 6, { closed: true });
        bodyPivot.add(makeMesh(`leech_annulus_${i + 1}`, ringGeo, matAnnuli));
        ringGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const finPt = torsoSpec.evalSurfaceAt(0.06 * S, sgn * (98 * Math.PI / 180), -0.028 * S);
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, finPt, {
            role: 'pectoral_fin', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-24, 24], z: [-28, 28] }
        }));
        buildCreatureFin(`leech_lat_fin_${side}`, null, matAnnuli, {
            scale: S, placement: `pectoral_${side}`,
            zStart: L.halfL * 0.54, zEnd: -L.halfL * 0.52,
            finSpan: L.finSpan, sweepBack: 0.14 * S, thickness: 0.028 * S, embed: 0.03 * S,
            rayCount: 4, rayMat: matBody, parent: finPivot
        });
    }

    if (dorsalStyle === 'pustule_sacs') {
        const sacCount = 8;
        for (let i = 0; i < sacCount; i++) {
            const t = i / (sacCount - 1);
            const z = L.halfL * 0.58 - t * (L.len * 0.58);
            const sgn = i % 2 === 0 ? 1 : -1;
            const ang = sgn * (0.20 + rand() * 0.12);
            const frame = torsoSpec.evalSurfaceFrameAt(z, ang, -0.010 * S);
            const rSac = (0.044 + 0.018 * Math.sin(t * Math.PI)) * girthScale * S;
            const collarGeo = makeLatheProfile([
                [0, -0.014 * S], [rSac * 1.22, -0.008 * S], [rSac * 1.15, 0.020 * S],
                [rSac * 0.72, 0.024 * S], [0, 0.012 * S]
            ], 10);
            const collar = makeMesh(`leech_sac_collar_${i + 1}`, collarGeo, matAnnuli);
            collar.position.set(frame.pos[0], frame.pos[1], frame.pos[2]);
            collar.rotation.set((rand() - 0.5) * 0.14, 0, -sgn * 0.22);
            bodyPivot.add(collar);
            collarGeo.dispose();

            const sacGeo = makeSmoothBlob(rSac, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.0, scaleY: 0.76, scaleZ: 1.18, seed: 30 + i * 7 });
            const sac = makeMesh(`leech_venom_sac_${i + 1}`, sacGeo, matGlow, false);
            sac.position.set(frame.pos[0] + frame.normal[0] * rSac * 0.42, frame.pos[1] + frame.normal[1] * rSac * 0.42, frame.pos[2] + frame.normal[2] * rSac * 0.42);
            bodyPivot.add(sac);
            sacGeo.dispose();
        }
    } else if (dorsalStyle === 'chitin_spines') {
        const spineCount = 9;
        for (let i = 0; i < spineCount; i++) {
            const t = i / (spineCount - 1);
            const z = L.halfL * 0.60 - t * (L.len * 0.62);
            const frame = torsoSpec.evalSurfaceFrameAt(z, 0, -0.022 * S);
            const hSpine = (0.14 + 0.08 * Math.sin(t * Math.PI)) * girthScale * S;
            const spineGeo = makeTaperedTube([
                [0, 0, 0],
                [(rand() - 0.5) * 0.015 * S, hSpine * 0.55, -hSpine * 0.28],
                [(rand() - 0.5) * 0.020 * S, hSpine, -hSpine * 0.72]
            ], [0.034 * S, 0.020 * S, 0.004 * S], 8, 6);
            const spine = makeMesh(`leech_dorsal_spine_${i + 1}`, spineGeo, matTooth);
            spine.position.set(frame.pos[0], frame.pos[1], frame.pos[2]);
            bodyPivot.add(spine);
            spineGeo.dispose();
        }
    }

    const harpoonFrame = torsoSpec.evalSurfaceFrameAt(-L.halfL * 0.22, 0.78, -0.035 * S);
    const harpoonShaftGeo = makeTaperedTube([
        [0, 0, 0],
        [0.14 * S, 0.16 * S, -0.10 * S],
        [0.24 * S, 0.28 * S, -0.18 * S]
    ], [0.016 * S, 0.013 * S, 0.010 * S], 8, 6);
    const harpoonShaft = makeMesh('leech_harpoon_shaft', harpoonShaftGeo, matMetal);
    harpoonShaft.position.set(harpoonFrame.pos[0], harpoonFrame.pos[1], harpoonFrame.pos[2]);
    bodyPivot.add(harpoonShaft);
    harpoonShaftGeo.dispose();

    const harpoonCollarGeo = makeLatheProfile([
        [0, -0.012 * S], [0.052 * S, -0.004 * S], [0.044 * S, 0.022 * S], [0, 0.026 * S]
    ], 10);
    const harpoonCollar = makeMesh('leech_scar_ridge', harpoonCollarGeo, matMaw);
    harpoonCollar.position.set(harpoonFrame.pos[0] + harpoonFrame.normal[0] * 0.028 * S, harpoonFrame.pos[1] + harpoonFrame.normal[1] * 0.028 * S, harpoonFrame.pos[2] + harpoonFrame.normal[2] * 0.028 * S);
    harpoonCollar.rotation.set(0.32, 0, -0.78);
    bodyPivot.add(harpoonCollar);
    harpoonCollarGeo.dispose();

    for (let b = 0; b < 3; b++) {
        const bz = -L.halfL * (0.34 + b * 0.09);
        const bang = 0.62 + (b - 1) * 0.18;
        const bFrame = torsoSpec.evalSurfaceFrameAt(bz, bang, -0.012 * S);
        const rBarn = (0.046 - b * 0.008) * S;
        const barnGeo = makeFaceted(makeLatheProfile([
            [0, 0], [rBarn, 0.004 * S], [rBarn * 0.72, rBarn * 0.85],
            [rBarn * 0.42, rBarn * 0.90], [rBarn * 0.34, rBarn * 0.40], [0, rBarn * 0.35]
        ], 7));
        const barn = makeMesh(`leech_barnacle_${b + 1}`, barnGeo, matTooth);
        barn.position.set(bFrame.pos[0], bFrame.pos[1], bFrame.pos[2]);
        barn.rotation.set(0.12 * (b - 1), 0, -bang);
        bodyPivot.add(barn);
        barnGeo.dispose();
    }

    const glandFrame = torsoSpec.evalSurfaceFrameAt(L.halfL * 0.28, -0.58, -0.014 * S);
    const glandGeo = makeSmoothBlob(0.082 * girthScale * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.0, scaleY: 0.78, scaleZ: 1.35, seed: 91 });
    const gland = makeMesh('leech_asymm_gland', glandGeo, matGlow, false);
    gland.position.set(glandFrame.pos[0] + glandFrame.normal[0] * 0.032 * S, glandFrame.pos[1] + glandFrame.normal[1] * 0.032 * S, glandFrame.pos[2] + glandFrame.normal[2] * 0.032 * S);
    bodyPivot.add(gland);
    glandGeo.dispose();

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.02 * S, L.halfL - 0.06 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-24, 24], y: [-38, 38], z: [-18, 18] }
    }));

    const headSpec = {
        headProfile: 'gastropod_soft',
        headLen: L.headLen,
        craniumW: L.chestRx * 1.48,
        craniumH: L.chestRy * 1.44,
        snoutW: L.rSucker * 1.46,
        snoutH: L.rSucker * 1.38,
        snoutDrop: 0.02 * S
    };
    const headMesh = markNamedPart(makeMesh('leech_head_hood', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);

    mountSurfaceDecal('leech_crown_mark', headMesh, matCrownDecal, [0.24 * S, 0.24 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: headPivot
    });

    const suckerGeo = makeLatheProfile([
        [0, -0.06 * S],
        [L.rSucker * 0.78, -0.04 * S],
        [L.rSucker * 0.96, 0.08 * S],
        [L.rSucker * 1.08, 0.17 * S],
        [L.rSucker * 1.02, 0.22 * S],
        [L.rSucker * 0.84, 0.22 * S],
        [L.rSucker * 0.68, 0.13 * S],
        [L.rGullet * 0.95, 0.03 * S],
        [0, 0.01 * S]
    ], 18);
    const suckerMesh = markNamedPart(makeMesh('leech_oral_sucker', suckerGeo, matMaw));
    suckerMesh.rotation.x = Math.PI * 0.5;
    suckerMesh.position.set(0, -0.01 * S, L.headLen * 0.54);
    headPivot.add(suckerMesh);
    suckerGeo.dispose();

    const lipPts = [];
    for (let k = 0; k < 16; k++) {
        const a = (k / 16) * Math.PI * 2;
        lipPts.push([Math.cos(a) * L.rSucker * 0.98, Math.sin(a) * L.rSucker * 0.94, 0]);
    }
    const lipGeo = makeTaperedTube(lipPts, 0.036 * S, 16, 7, { closed: true });
    const lipMesh = makeMesh('leech_oral_lip_ridge', lipGeo, matAnnuli);
    lipMesh.position.set(0, -0.01 * S, L.headLen * 0.54 + 0.19 * S);
    headPivot.add(lipMesh);
    lipGeo.dispose();

    const gulletGeo = makeSmoothBlob(L.rGullet * 0.92, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.0, scaleY: 0.95, scaleZ: 0.65, seed: 44 });
    const gulletMesh = makeMesh('leech_gullet_core', gulletGeo, matGlow, false);
    gulletMesh.position.set(0, -0.01 * S, L.headLen * 0.54 + 0.05 * S);
    headPivot.add(gulletMesh);
    gulletGeo.dispose();

    const outerFangCount = 8;
    for (let i = 0; i < outerFangCount; i++) {
        const a = (i / outerFangCount) * Math.PI * 2 + Math.PI / outerFangCount;
        const cx = Math.cos(a);
        const cy = Math.sin(a);
        const rBase = L.rSucker * 0.80;
        const rTip = L.rSucker * 0.44;
        const zBase = L.headLen * 0.54 + 0.16 * S;
        const fangGeo = makeTaperedTube([
            [cx * rBase, cy * rBase - 0.01 * S, zBase - 0.02 * S],
            [cx * (rBase * 0.78), cy * (rBase * 0.78) - 0.01 * S, zBase + 0.04 * S],
            [cx * rTip, cy * rTip - 0.01 * S, zBase + 0.01 * S]
        ], [0.024 * S, 0.016 * S, 0.004 * S], 6, 5);
        headPivot.add(makeMesh(`leech_fang_outer_${i + 1}`, fangGeo, matTooth));
        fangGeo.dispose();
    }

    for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2 + Math.PI * 0.5;
        const cx = Math.cos(a);
        const cy = Math.sin(a);
        const zJaw = L.headLen * 0.54 + 0.10 * S;
        const bladeGeo = makeFaceted(makeTaperedTube([
            [cx * L.rSucker * 0.62, cy * L.rSucker * 0.62 - 0.01 * S, zJaw - 0.03 * S],
            [cx * L.rGullet * 1.15, cy * L.rGullet * 1.15 - 0.01 * S, zJaw + 0.05 * S],
            [cx * L.rGullet * 0.48, cy * L.rGullet * 0.48 - 0.01 * S, zJaw + 0.03 * S]
        ], [0.034 * S, 0.024 * S, 0.006 * S], 6, 5));
        headPivot.add(makeMesh(`leech_trijaw_${i + 1}`, bladeGeo, matTooth));
        bladeGeo.dispose();
    }

    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -L.rSucker * 0.36, L.headLen * 0.56], {
        role: 'jaw_hinge', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 42] }
    }));
    const proboscisGeo = makeTaperedTube([
        [0, L.rSucker * 0.24, -0.03 * S],
        [0, L.rSucker * 0.20, 0.09 * S],
        [0, L.rSucker * 0.14, 0.19 * S]
    ], [0.044 * S, 0.032 * S, 0.014 * S], 8, 7);
    jawPivot.add(makeMesh('leech_proboscis', proboscisGeo, matMaw));
    proboscisGeo.dispose();

    const lowerLipGeo = makeTaperedTube([
        [-L.rSucker * 0.42, 0.02 * S, 0.06 * S],
        [0, -0.02 * S, 0.18 * S],
        [L.rSucker * 0.42, 0.02 * S, 0.06 * S]
    ], [0.022 * S, 0.032 * S, 0.022 * S], 8, 6);
    jawPivot.add(makeMesh('leech_jaw_lip', lowerLipGeo, matAnnuli));
    lowerLipGeo.dispose();

    const ocelliConfigs = [
        { x: 0.075, y: 0.21, z: 0.34, r: 0.034 },
        { x: 0.155, y: 0.18, z: 0.27, r: 0.028 },
        { x: 0.215, y: 0.13, z: 0.19, r: 0.022 }
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        ocelliConfigs.forEach((cfg, idx) => {
            const rEye = cfg.r * girthScale * S;
            const eyeGeo = makeSmoothBlob(rEye, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.0, scaleY: 0.88, scaleZ: 1.0, seed: 12 + idx });
            const eye = makeMesh(`leech_ocellus_${side}${idx + 1}`, eyeGeo, matEye);
            eye.position.set(sgn * cfg.x * girthScale * S, cfg.y * girthScale * S, cfg.z * S);
            headPivot.add(eye);
            eyeGeo.dispose();
        });

        for (let b = 0; b < 2; b++) {
            const yOff = (b === 0 ? 0.06 : -0.10) * girthScale * S;
            const zBase = L.headLen * 0.56 + 0.08 * S;
            const barbelGeo = makeTaperedTube([
                [sgn * L.rSucker * 0.78, yOff, zBase - 0.04 * S],
                [sgn * L.rSucker * 1.18, yOff - 0.04 * S, zBase + 0.06 * S],
                [sgn * L.rSucker * 1.32, yOff - 0.12 * S, zBase - 0.04 * S]
            ], [0.024 * S, 0.015 * S, 0.005 * S], 8, 6);
            headPivot.add(makeMesh(`leech_barbel_${side}${b + 1}`, barbelGeo, matAnnuli));
            barbelGeo.dispose();
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S, style: 'aquatic_propulsion', name: 'leech_tail',
        length: L.tailLen, rMid: 0.17 * girthScale * S, rTip: 0.085 * girthScale * S,
        boneCount: 4, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] } });
    }

    const caudalGeo = makeLatheProfile([
        [0, -0.04 * S],
        [L.rCaudal * 0.45, -0.02 * S],
        [L.rCaudal * 0.96, 0.05 * S],
        [L.rCaudal * 1.04, 0.10 * S],
        [L.rCaudal * 0.88, 0.12 * S],
        [L.rCaudal * 0.65, 0.06 * S],
        [0, 0.04 * S]
    ], 16);
    const caudalSucker = markNamedPart(makeMesh('leech_caudal_sucker', caudalGeo, matAnnuli));
    caudalSucker.rotation.x = -Math.PI * 0.66;
    caudalSucker.position.set(0, -0.02 * S, 0.025 * S);
    tailRes.tipBone.add(caudalSucker);
    caudalGeo.dispose();

    const caudalPadGeo = makeLatheProfile([
        [0, 0], [L.rCaudal * 0.72, 0.005 * S], [L.rCaudal * 0.62, 0.026 * S], [0, 0.020 * S]
    ], 14);
    const caudalPad = makeMesh('leech_caudal_pad', caudalPadGeo, matMaw);
    caudalPad.rotation.x = -Math.PI * 0.66;
    caudalPad.position.set(0, -0.045 * S, -0.015 * S);
    tailRes.tipBone.add(caudalPad);
    caudalPadGeo.dispose();

    buildCreatureFin('leech_caudal_fin', null, matAnnuli, {
        scale: S, placement: 'caudal', zStart: 0.16 * S, zEnd: -0.10 * S,
        finSpan: L.finSpan * 0.78, sweepBack: 0.16 * S, thickness: 0.022 * S, embed: 0.03 * S,
        rayCount: 3, rayMat: matBody, parent: tailRes.tipBone
    });

    addSocket('head_top', headPivot, [0, L.chestRy * 0.82, L.headLen * 0.24], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, L.rSucker * 0.24, 0.18 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('back_mount', bodyPivot, [0, sMid.topY + 0.02 * S, 0.12 * S], [0, 0, 0], { accepts: ['character_rider', 'vfx_status'] });

    addAutoCollider(torsoMesh, { name: 'col_leech_torso', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider(headMesh, { name: 'col_leech_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: { tailLength: Number(L.tailLen.toFixed(4)) }
    });
}