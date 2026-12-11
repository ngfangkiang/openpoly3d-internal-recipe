// Asset: narwhal | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (02c_aquatic_flyer) | Rig: aquatic_flyer | Pivot: center (locked)
// Blueprint: Vinyl-chibi Arctic Narwhal with spiral ivory tusk, horizontal flukes, and optional explorer harness

export const meta = {
    id: 'narwhal',
    name: 'Arctic Narwhal',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'arctic_mount', 'bioluminescent_accent'],
    sceneTags: ['aquatic', 'narwhal', 'whale', 'arctic', 'underwater', 'vinyl_chibi'],
    region: ['arctic'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arctic_slate', options: ['arctic_slate', 'frost_beluga', 'aurora_midnight'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.42, min: 1.18, max: 1.68, step: 0.10 },
        tuskLength: { type: 'number', group: 'proportion', default: 0.95, min: 0.55, max: 1.35, step: 0.10 },
        hasExplorerHarness: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arctic Narwhal', values: { colorway: 'arctic_slate', accentColor: '', bodyLength: 1.42, tuskLength: 0.95, hasExplorerHarness: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Narwhal Calf', values: { colorway: 'frost_beluga', accentColor: '', bodyLength: 1.18, tuskLength: 0.55, hasExplorerHarness: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Ice Monarch', values: { colorway: 'aurora_midnight', accentColor: '', bodyLength: 1.68, tuskLength: 1.35, hasExplorerHarness: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Aurora Bioluminescence', values: { colorway: 'aurora_midnight', accentColor: '#00E5FF', bodyLength: 1.48, tuskLength: 1.05, hasExplorerHarness: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wild Arctic Swimmer', values: { colorway: 'arctic_slate', accentColor: '#FF9E2C', bodyLength: 1.52, tuskLength: 1.15, hasExplorerHarness: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['beluga_whale', 'arctic_orca', 'emperor_penguin', 'iceberg_arch_reef'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeCurvedPatch,
        makeTaperedTube, makeLoftSurface, makeFaceted, wrapRibbonOnSurface,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
        buildStylizedEye, buildCreatureFin, buildCreatureTail,
        makeConformedSaddlePad, buildSaddleBedroll,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arctic_slate', 'frost_beluga', 'aurora_midnight'], 'arctic_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.18, 1.68, 1.42);
    const tuskLength = clamp(options.tuskLength, 0.55, 1.35, 0.95);
    const hasExplorerHarness = options.hasExplorerHarness !== undefined ? Boolean(options.hasExplorerHarness) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, tuskLength, hasExplorerHarness, nightMode, scale: S });

    const PALETTES = {
        arctic_slate: {
            body: '#5D7B93', belly: '#E8F0F6', spot: '#3A4F63', fin: '#49657C',
            tusk: '#F3E9D2', tuskRidge: '#D9C8A6', leather: '#6E4726', cloth: '#C93B4B',
            brass: '#D4A24C', iris: '#1E6B8A', glow: '#00E5FF'
        },
        frost_beluga: {
            body: '#BFD4E2', belly: '#F4F9FC', spot: '#88A6BC', fin: '#9CB9CC',
            tusk: '#FFF6E5', tuskRidge: '#E2D4B7', leather: '#8A5A32', cloth: '#2F6FD6',
            brass: '#D4A24C', iris: '#2E7D8C', glow: '#7CE8FF'
        },
        aurora_midnight: {
            body: '#2C3F5E', belly: '#9BB5CC', spot: '#1B2840', fin: '#233452',
            tusk: '#EFE4CC', tuskRidge: '#C9B996', leather: '#4D331E', cloth: '#3B8C5A',
            brass: '#D9A74A', iris: '#00B8D4', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.arctic_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.28 * S,
        chestRy: 0.30 * S,
        headLen: 0.44 * S,
        tuskLen: tuskLength * S,
        rTuskBase: 0.044 * S,
        rTuskTip: 0.007 * S,
        finSpan: 0.34 * S,
        tailLen: 0.64 * S,
        flukeSpan: 0.36 * S,
        rEye: 0.036 * S,
        hasExplorerHarness
    });

    const matBody = makeMat('mat_narwhal_body', 'organic_skin', { color: pal.body, roughness: 0.38, metalness: 0.04, microKind: 'hide_wrinkle', normalScale: 0.35 });
    const matBelly = makeMat('mat_narwhal_belly', 'organic_skin', { color: pal.belly, roughness: 0.44, metalness: 0.02 });
    const matSpot = makeMat('mat_narwhal_spot', 'organic_skin', { color: pal.spot, roughness: 0.54, metalness: 0.02 });
    const matFin = makeMat('mat_narwhal_fin', 'secondary_trim', { color: pal.fin, roughness: 0.42, metalness: 0.04 });
    const matTusk = makeMat('mat_narwhal_tusk', 'secondary_trim', { color: pal.tusk, roughness: 0.34, metalness: 0.05, microKind: 'horn_bone', normalScale: 0.45 });
    const matTuskRidge = makeMat('mat_narwhal_tusk_ridge', 'secondary_trim', { color: pal.tuskRidge, roughness: 0.46, metalness: 0.04 });
    const matBlush = makeMat('mat_narwhal_blush', 'organic_skin', { color: '#F29A9A', roughness: 0.52, metalness: 0.0 });
    const matOral = makeMat('mat_narwhal_oral', 'organic_skin', { color: '#4A2B36', roughness: 0.62, metalness: 0.0 });
    const matTongue = makeMat('mat_narwhal_tongue', 'organic_skin', { color: '#D97B84', roughness: 0.48, metalness: 0.0 });
    const matLeather = makeMat('mat_harness_leather', 'wood_natural', { color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather' });
    const matCloth = makeMat('mat_harness_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_harness_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.86 });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', { color: '#CFEFFF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide });
    const matGlow = makeMat('mat_aurora_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const decalCrestMat = makeCanvasDecal('mat_decal_arctic_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#1E3A54';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.stroke();
        ctx.fillStyle = '#EAF6FF';
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const rad = i % 2 === 0 ? r * 0.68 : r * 0.28;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arctic_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_narwhal_body) matByName.mat_narwhal_body.color.set(p.body);
        if (matByName.mat_narwhal_belly) matByName.mat_narwhal_belly.color.set(p.belly);
        if (matByName.mat_narwhal_spot) matByName.mat_narwhal_spot.color.set(p.spot);
        if (matByName.mat_narwhal_fin) matByName.mat_narwhal_fin.color.set(p.fin);
        if (matByName.mat_narwhal_tusk) matByName.mat_narwhal_tusk.color.set(p.tusk);
        if (matByName.mat_narwhal_tusk_ridge) matByName.mat_narwhal_tusk_ridge.color.set(p.tuskRidge);
        if (matByName.mat_harness_leather) matByName.mat_harness_leather.color.set(p.leather);
        if (matByName.mat_harness_cloth) matByName.mat_harness_cloth.color.set(p.cloth);
        if (matByName.mat_harness_brass) matByName.mat_harness_brass.color.set(p.brass);
        if (matByName.mat_aurora_glow) {
            matByName.mat_aurora_glow.color.set(g);
            setDayEmissive(matByName.mat_aurora_glow, g, 0.35);
            setNightEmissive(matByName.mat_aurora_glow, g, 1.65);
        }
    });

    // 1. Hydrodynamic Torso Hierarchy
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-22, 22] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.84, 0.56, 0.022 * S, {
        dorsalRidge: 0.05, sternalKeel: 0.04, bellyFlat: 0.16,
        muscleProfile: { pectoralBulge: 0.10, flankTuck: 0.06, haunchFlare: 0.05 }
    });
    const torsoMesh = markNamedPart(makeMesh('narwhal_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 26, radialSeg: 20 }), matBody));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.38, L.len * 0.62, 0.012 * S, 1 / (sMid.rx * 1.02), 0, { oval: 0.88, segX: 12, segY: 12 });
    const bellyMesh = makeMesh('narwhal_belly', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.004 * S, 0.04 * S);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    // Signature low bumpy narwhal dorsal ridge (no tall dorsal fin)
    const ridgeSpecs = [
        [0.18, 0.022, 0.036], [0.04, 0.026, 0.044], [-0.10, 0.028, 0.046],
        [-0.24, 0.024, 0.040], [-0.36, 0.018, 0.032]
    ];
    for (const [idx, [zFrac, hBump, lBump]] of ridgeSpecs.entries()) {
        const zPos = zFrac * L.len;
        const sl = torsoSpec.evalAtZ(zPos);
        const bumpGeo = makeSmoothBlob(hBump * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.72, scaleY: 0.85, scaleZ: lBump / hBump, seed: 31 + idx });
        const bump = makeMesh(`narwhal_dorsal_ridge_${idx + 1}`, bumpGeo, matSpot);
        bump.position.set(0, sl.topY - 0.008 * S, zPos);
        bodyPivot.add(bump);
        bumpGeo.dispose();
    }

    // Mottled arctic flank spots (asymmetric 3D vinyl patches seated cleanly on torso surface)
    const spotSpecs = [
        [0.24, 34, 0.056, 0.042], [0.06, -42, 0.064, 0.048], [-0.08, 48, 0.058, 0.044],
        [-0.20, -32, 0.052, 0.040], [-0.30, 38, 0.044, 0.036], [0.14, -24, 0.046, 0.038]
    ];
    for (const [idx, [zFrac, angDeg, rA, rB]] of spotSpecs.entries()) {
        const zPos = zFrac * L.len;
        const f = torsoSpec.evalSurfaceFrameAt(zPos, angDeg * Math.PI / 180, -0.006 * S);
        const spotGeo = makeSmoothBlob(rA * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.0, scaleY: 0.24, scaleZ: rB / rA, seed: 71 + idx });
        const spot = makeMesh(`narwhal_mottle_spot_${idx + 1}`, spotGeo, matSpot);
        spot.position.set(f.pos[0], f.pos[1], f.pos[2]);
        const upVec = new THREE.Vector3(0, 1, 0);
        const nVec = new THREE.Vector3(f.normal[0], f.normal[1], f.normal[2]).normalize();
        spot.quaternion.setFromUnitVectors(upVec, nVec);
        bodyPivot.add(spot);
        spotGeo.dispose();
    }

    // Bioluminescent lateral frost veins (subtle by day, aurora glow in nightMode)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const veinPts = [];
        for (let i = 0; i <= 5; i++) {
            const t = i / 5;
            const z = L.halfL * (0.48 - t * 1.12);
            const ang = sgn * ((72 + Math.sin(t * Math.PI) * 14) * Math.PI / 180);
            veinPts.push(torsoSpec.evalSurfaceAt(z, ang, 0.003 * S));
        }
        const veinGeo = makeTaperedTube(veinPts, [0.005 * S, 0.011 * S, 0.012 * S, 0.010 * S, 0.007 * S, 0.004 * S], 14, 6, { profile: 'd_trim', normalHint: [sgn, 0.2, 0] });
        bodyPivot.add(makeMesh(`narwhal_aurora_vein_${side}`, veinGeo, matGlow, false));
        veinGeo.dispose();
    }

    // 2. Head, Melon, Eyes, Smiling Jaw & Spiraled Ivory Tusk
    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.015 * S, L.halfL - 0.045 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-14, 14] }
    }));

    const headSpec = {
        headProfile: 'default',
        headLen: L.headLen,
        craniumW: 0.42 * S,
        craniumH: 0.40 * S,
        snoutW: 0.30 * S,
        snoutH: 0.26 * S,
        snoutDrop: 0.03 * S,
        cheekFullness: 0.16,
        crownTaper: 0.06
    };
    const headMesh = markNamedPart(makeMesh('narwhal_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);

    // Bulbous cetacean forehead melon
    const melonPt = evalCreatureHeadPoint(headSpec, 0.56, 0, -0.025 * S);
    const melonGeo = makeSmoothBlob(0.165 * S, { wSeg: 14, hSeg: 12, amp: 0.03, scaleX: 1.06, scaleY: 0.88, scaleZ: 1.15, seed: 19 });
    const melonMesh = makeMesh('narwhal_melon_dome', melonGeo, matBody);
    melonMesh.position.set(0, melonPt[1] - 0.018 * S, melonPt[2] - 0.01 * S);
    headPivot.add(melonMesh);
    melonGeo.dispose();

    // Blowhole atop the crown (top-down silhouette polish)
    const blowPt = evalCreatureHeadPoint(headSpec, 0.24, 0, -0.004 * S);
    const blowRimGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.032 * S, 0.012 * S], [0.016 * S, 0.014 * S], [0, 0.008 * S]], 12, [1.25, 1, 0.72]);
    const blowRim = makeMesh('narwhal_blowhole_rim', blowRimGeo, matSpot);
    blowRim.position.set(0, blowPt[1] - 0.004 * S, blowPt[2]);
    headPivot.add(blowRim);
    blowRimGeo.dispose();

    const blowSlitGeo = makeRoundedBox(0.038 * S, 0.008 * S, 0.014 * S, 0.003 * S, 2);
    const blowSlit = makeMesh('narwhal_blowhole_slit', blowSlitGeo, matOral);
    blowSlit.position.set(0, blowPt[1] + 0.006 * S, blowPt[2]);
    headPivot.add(blowSlit);
    blowSlitGeo.dispose();

    // Stylized vinyl eyes, gentle brows, and rosy cheeks
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyePt = evalCreatureHeadPoint(headSpec, 0.52, sgn * 72, -0.006 * S);
        const eyeRes = buildStylizedEye(`narwhal_eye_${side}`, {
            radius: L.rEye, irisColor: pal.iris, scleraColor: '#F5FAFF',
            pupilShape: 'round', highlightStyle: 'anime_dual', showLash: false, showEyelid: true,
            eyelidColor: pal.body, skinMat: matBody
        });
        eyeRes.group.position.set(eyePt[0], eyePt[1] - 0.012 * S, eyePt[2]);
        eyeRes.group.rotation.set(0.06, sgn * 1.12, 0);
        headPivot.add(eyeRes.group);

        const browPt = evalCreatureHeadPoint(headSpec, 0.50, sgn * 62, 0.004 * S);
        const browGeo = makeTaperedTube([[0, 0, -0.025 * S], [0, 0.008 * S, 0], [0, -0.004 * S, 0.028 * S]], [0.007 * S, 0.010 * S, 0.006 * S], 6, 6);
        const brow = makeMesh(`narwhal_brow_${side}`, browGeo, matSpot);
        brow.position.set(browPt[0], browPt[1] + 0.012 * S, browPt[2]);
        brow.rotation.y = sgn * 0.25;
        headPivot.add(brow);
        browGeo.dispose();

        const blushPt = evalCreatureHeadPoint(headSpec, 0.58, sgn * 84, -0.004 * S);
        const blushGeo = makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 0.45, scaleY: 0.72, scaleZ: 1.15, seed: 40 + sgn });
        const blush = makeMesh(`narwhal_cheek_blush_${side}`, blushGeo, matBlush);
        blush.position.set(blushPt[0], blushPt[1] - 0.028 * S, blushPt[2]);
        headPivot.add(blush);
        blushGeo.dispose();
    }

    // Articulated smiling lower jaw
    const jawPivot = markNamedPart(mountPivotAtLocal('jaw_pivot', headPivot, [0, -0.085 * S, 0.10 * S], {
        role: 'jaw_open', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 32] }
    }));
    const jawGeo = makeSmoothBlob(0.115 * S, { wSeg: 12, hSeg: 10, amp: 0.02, scaleX: 1.18, scaleY: 0.56, scaleZ: 1.48, seed: 53 });
    const jawMesh = makeMesh('narwhal_lower_jaw', jawGeo, matBelly);
    jawMesh.position.set(0, -0.018 * S, 0.11 * S);
    jawPivot.add(jawMesh);
    jawGeo.dispose();

    const oralGeo = makeSmoothBlob(0.082 * S, { wSeg: 10, hSeg: 8, amp: 0.01, scaleX: 1.12, scaleY: 0.34, scaleZ: 1.25, seed: 57 });
    const oralMesh = makeMesh('narwhal_oral_cavity', oralGeo, matOral);
    oralMesh.position.set(0, 0.012 * S, 0.10 * S);
    jawPivot.add(oralMesh);
    oralGeo.dispose();

    const tongueGeo = makeSmoothBlob(0.056 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.05, scaleY: 0.28, scaleZ: 1.22, seed: 59 });
    const tongueMesh = makeMesh('narwhal_tongue', tongueGeo, matTongue);
    tongueMesh.position.set(0, 0.018 * S, 0.11 * S);
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    // Spiraled Arctic Ivory Tusk (authentic slight left-of-center eruption for macro asymmetry)
    const tuskPivot = markNamedPart(mountPivotAtLocal('tusk_pivot', headPivot, [0.018 * S, -0.012 * S, L.headLen * 0.66], {
        role: 'tusk_flex', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-8, 8], y: [-10, 10] }
    }));

    const collarGeo = makeLatheProfile([
        [0, -0.04 * S], [L.rTuskBase * 1.45, -0.04 * S],
        [L.rTuskBase * 1.52, 0.01 * S], [L.rTuskBase * 1.24, 0.05 * S],
        [L.rTuskBase * 1.02, 0.065 * S], [0, 0.065 * S]
    ], 14);
    const tuskCollar = makeMesh('narwhal_tusk_collar', collarGeo, matSpot);
    tuskCollar.rotation.x = Math.PI * 0.5;
    tuskPivot.add(tuskCollar);
    collarGeo.dispose();

    const tuskPts = [
        [0, 0, -0.055 * S], [0, 0, L.tuskLen * 0.25], [0, 0, L.tuskLen * 0.55],
        [0, 0, L.tuskLen * 0.82], [0, 0, L.tuskLen]
    ];
    const tuskRadii = [
        L.rTuskBase * 1.08, L.rTuskBase * 0.82, L.rTuskBase * 0.55,
        L.rTuskBase * 0.28, L.rTuskTip
    ];
    const tuskGeo = makeTaperedTube(tuskPts, tuskRadii, 20, 12, { capEnds: true });
    const tuskMesh = markNamedPart(makeMesh('narwhal_tusk_shaft', tuskGeo, matTusk));
    tuskPivot.add(tuskMesh);
    tuskGeo.dispose();

    // Twin helical left-handed spiral grooves wrapped along the ivory tusk
    const evalTuskR = (_y, t) => L.rTuskBase * (1 - t) + L.rTuskTip * t;
    for (const [sIdx, startDeg] of [0, 180].entries()) {
        const spiralGeo = wrapRibbonOnSurface(evalTuskR, 0.03 * S, L.tuskLen * 0.94, {
            turns: 4.5, samples: 44, thickness: 0.0065 * S, width: 0.015 * S,
            embed: 0.003 * S, startDeg, profile: 'round'
        });
        const spiralMesh = makeMesh(`narwhal_tusk_spiral_${sIdx + 1}`, spiralGeo, matTuskRidge);
        spiralMesh.rotation.x = Math.PI * 0.5;
        tuskPivot.add(spiralMesh);
        spiralGeo.dispose();
    }

    const tipCrystalGeo = makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0));
    tipCrystalGeo.scale(0.85, 0.85, 2.2);
    const tipCrystal = makeMesh('narwhal_tusk_tip_crystal', tipCrystalGeo, matGlow, false);
    tipCrystal.position.set(0, 0, L.tuskLen + 0.008 * S);
    tuskPivot.add(tipCrystal);
    tipCrystalGeo.dispose();

    // 3. Articulated Pectoral Flippers
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pPt = torsoSpec.evalSurfaceAt(L.halfL * 0.34, sgn * (112 * Math.PI / 180), -0.025 * S);
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, pPt, {
            role: 'pectoral_fin', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-20, 20], y: [-28, 28], z: [-28, 28] }
        }));
        const cuffGeo = makeSmoothBlob(0.055 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.85, scaleY: 0.65, scaleZ: 1.35, seed: 80 + sgn });
        finPivot.add(makeMesh(`narwhal_flipper_root_${side}`, cuffGeo, matBody));
        cuffGeo.dispose();

        buildCreatureFin(`narwhal_pectoral_${side}`, null, matFin, {
            scale: S, placement: `pectoral_${side}`,
            zStart: 0.13 * S, zEnd: -0.11 * S, finSpan: L.finSpan, sweepBack: 0.14 * S,
            thickness: 0.036 * S, embed: 0.025 * S, rayCount: 2, rayMat: matBelly, parent: finPivot
        });
    }

    // 4. Skinned Propulsion Tail & Horizontal Cetacean Tail Flukes
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S, style: 'aquatic_propulsion', name: 'narwhal_tail',
        length: L.tailLen, rMid: 0.090 * S, rTip: 0.038 * S, boneCount: 3, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-28, 28], y: [-22, 22] } });
    }

    // Peduncle dorsal/ventral stability keels
    for (const [kIdx, yDir] of [1, -1].entries()) {
        const keelGeo = makeTaperedTube([[0, yDir * 0.028 * S, 0.18 * S], [0, yDir * 0.024 * S, 0.06 * S], [0, yDir * 0.012 * S, -0.02 * S]], [0.012 * S, 0.014 * S, 0.008 * S], 8, 6, { profile: 'd_trim', normalHint: [0, yDir, 0] });
        tailRes.tipBone.add(makeMesh(`narwhal_peduncle_keel_${kIdx === 0 ? 'top' : 'bot'}`, keelGeo, matSpot));
        keelGeo.dispose();
    }

    // Horizontal butterfly cetacean tail flukes mounted cleanly on tipBone
    const flukeHubGeo = makeSmoothBlob(0.048 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.45, seed: 95 });
    const flukeHub = makeMesh('narwhal_fluke_hub', flukeHubGeo, matFin);
    flukeHub.position.set(0, 0, 0.015 * S);
    tailRes.tipBone.add(flukeHub);
    flukeHubGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const lobePath = [
            [sgn * 0.010 * S, 0, 0.028 * S],
            [sgn * L.flukeSpan * 0.34, 0.004 * S, -0.015 * S],
            [sgn * L.flukeSpan * 0.72, 0.008 * S, -0.095 * S],
            [sgn * L.flukeSpan, 0.012 * S, -0.175 * S]
        ];
        const lobeStations = [
            { t: 0.00, profile: 'airfoil', thickness: 0.046 * S, chord: 0.16 * S },
            { t: 0.35, profile: 'airfoil', thickness: 0.034 * S, chord: 0.24 * S },
            { t: 0.75, profile: 'airfoil', thickness: 0.020 * S, chord: 0.18 * S },
            { t: 1.00, profile: 'airfoil', thickness: 0.008 * S, chord: 0.05 * S }
        ];
        const lobeGeo = makeLoftSurface(lobePath, lobeStations, {
            tubularSeg: 12, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side
        });
        tailRes.tipBone.add(markNamedPart(makeMesh(`narwhal_fluke_${side}`, lobeGeo, matFin)));
        lobeGeo.dispose();
    }

    // 5. Optional Arctic Explorer Harness (Structure Knob — Hero Asymmetry)
    if (hasExplorerHarness) {
        const padGeo = makeConformedSaddlePad(torsoSpec, -0.20 * S, 0.24 * S, {
            segZ: 12, segA: 14, spanAngleDeg: 118, thickness: 0.022 * S, clearance: 0.006 * S
        });
        const saddlePad = markNamedPart(makeMesh('narwhal_saddle_pad', padGeo, matLeather));
        bodyPivot.add(saddlePad);
        padGeo.dispose();

        // Circular arctic expedition crest decal on top of saddle pad
        mountSurfaceDecal('narwhal_crest_decal', saddlePad, decalCrestMat, [0.15 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: bodyPivot
        });

        // Front & rear leather girth straps + brass side buckles
        for (const [sIdx, zStrap] of [0.16 * S, -0.14 * S].entries()) {
            const strapPts = [];
            const nPts = 18;
            for (let i = 0; i <= nPts; i++) {
                const ang = (i / nPts) * Math.PI * 2;
                strapPts.push(torsoSpec.evalSurfaceAt(zStrap, ang, 0.012 * S));
            }
            const strapGeo = makeTaperedTube(strapPts, 0.014 * S, 24, 6, { profile: 'strap', aspect: 0.42, closed: true });
            bodyPivot.add(makeMesh(`narwhal_girth_strap_${sIdx + 1}`, strapGeo, matLeather));
            strapGeo.dispose();

            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const bPt = torsoSpec.evalSurfaceAt(zStrap, sgn * (74 * Math.PI / 180), 0.016 * S);
                const buckleGeo = makeRoundedBox(0.022 * S, 0.044 * S, 0.048 * S, 0.006 * S, 2);
                const buckle = makeMesh(`narwhal_buckle_${sIdx + 1}_${side}`, buckleGeo, matBrass);
                buckle.position.set(bPt[0], bPt[1], bPt[2]);
                buckle.rotation.z = sgn * -0.28 + (rand() - 0.5) * 0.04;
                bodyPivot.add(buckle);
                buckleGeo.dispose();
            }
        }

        // Right-flank expedition bedroll (asymmetric macro focal accent)
        buildSaddleBedroll('narwhal_bedroll', torsoSpec, {
            cloth: matCloth, strap: matLeather, buckle: matBrass
        }, {
            scale: S, placement: 'flank_longitudinal', side: 'r',
            zCenter: -0.02 * S, angRad: -62 * Math.PI / 180, radius: 0.056 * S, length: 0.28 * S, parent: bodyPivot
        });

        // Left-flank brass arctic beacon lantern (asymmetric focal + nightMode glow)
        const lAnchor = torsoSpec.evalSurfaceAt(0.14 * S, 48 * Math.PI / 180, 0.008 * S);
        const lTop = [lAnchor[0] + 0.065 * S, lAnchor[1] + 0.115 * S, lAnchor[2] + 0.05 * S];
        const armGeo = makeTaperedTube([
            [lAnchor[0] - 0.015 * S, lAnchor[1] - 0.015 * S, lAnchor[2]],
            [lAnchor[0] + 0.055 * S, lAnchor[1] + 0.095 * S, lAnchor[2] + 0.02 * S],
            lTop
        ], [0.014 * S, 0.011 * S, 0.009 * S], 10, 6);
        bodyPivot.add(makeMesh('narwhal_beacon_arm', armGeo, matBrass));
        armGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, 0], [0.046 * S, 0], [0.042 * S, 0.018 * S], [0.022 * S, 0.032 * S], [0, 0.036 * S]
        ], 12);
        const lanternCap = makeMesh('narwhal_beacon_cap', capGeo, matBrass);
        lanternCap.position.set(lTop[0], lTop[1] - 0.012 * S, lTop[2]);
        bodyPivot.add(lanternCap);
        capGeo.dispose();

        const baseGeo = makeLatheProfile([
            [0, 0], [0.038 * S, 0], [0.042 * S, 0.014 * S], [0, 0.014 * S]
        ], 12);
        const lanternBase = makeMesh('narwhal_beacon_base', baseGeo, matBrass);
        lanternBase.position.set(lTop[0], lTop[1] - 0.088 * S, lTop[2]);
        bodyPivot.add(lanternBase);
        baseGeo.dispose();

        const glassGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.039 * S, 0.032 * S], [0.034 * S, 0.066 * S], [0, 0.066 * S]
        ], 12);
        const lanternGlass = makeMesh('narwhal_beacon_glass', glassGeo, matGlass, false);
        lanternGlass.position.set(lTop[0], lTop[1] - 0.076 * S, lTop[2]);
        bodyPivot.add(lanternGlass);
        glassGeo.dispose();

        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0));
        const lanternCore = makeMesh('narwhal_beacon_core', coreGeo, matGlow, false);
        lanternCore.position.set(lTop[0], lTop[1] - 0.044 * S, lTop[2]);
        bodyPivot.add(lanternCore);
        coreGeo.dispose();

        // Decorative brass tusk band
        const bandGeo = makeLatheProfile([
            [0, 0], [L.rTuskBase * 1.05, 0], [L.rTuskBase * 1.12, 0.014 * S],
            [L.rTuskBase * 1.05, 0.028 * S], [0, 0.028 * S]
        ], 14);
        const tuskBand = makeMesh('narwhal_tusk_brass_band', bandGeo, matBrass);
        tuskBand.rotation.x = Math.PI * 0.5;
        tuskBand.position.set(0, 0, L.tuskLen * 0.16);
        tuskPivot.add(tuskBand);
        bandGeo.dispose();
    }

    // 6. Standard Sockets & Analytical Colliders
    const topCrown = evalCreatureHeadPoint(headSpec, 0.35, 0, 0.015 * S);
    addSocket('head_top', headPivot, [0, topCrown[1] + 0.01 * S, topCrown[2]], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0.01 * S, 0.18 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    const saddleTop = torsoSpec.evalAtZ(0.02 * S);
    addSocket('back_mount', bodyPivot, [0, saddleTop.topY + 0.024 * S, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'backpack'] });

    addAutoCollider(torsoMesh, { name: 'col_narwhal_body', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });
    addCollider({
        name: 'col_narwhal_tusk', type: 'capsule', parentNode: tuskPivot, axis: 'z',
        center: [0, 0, L.tuskLen * 0.5], radius: L.rTuskBase * 0.9, height: L.tuskLen, layer: 'creature'
    });
    addCollider({
        name: 'col_narwhal_tail', type: 'box', parentNode: tailRes.tailPivot,
        center: [0, 0, -L.tailLen * 0.52], halfExtents: [L.flukeSpan * 0.85, 0.12 * S, L.tailLen * 0.55], layer: 'creature'
    });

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
            tuskLength: Number(L.tuskLen.toFixed(4))
        }
    });
}