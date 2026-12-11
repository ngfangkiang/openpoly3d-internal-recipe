// Asset: abyssal_jellyfish | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2C aquatic_flyer) | Rig: aquatic_flyer | Pivot: center
// Bioluminescent vinyl-chibi moon jellyfish with translucent dome, glowing gonads, scalloped lappets, and skinned oral ribbon.

export const meta = {
    id: 'abyssal_jellyfish',
    name: 'Bioluminescent Moon Jellyfish',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'bioluminescent_bell', 'drifting_tentacles'],
    sceneTags: ['aquatic', 'jellyfish', 'underwater', 'bioluminescent', 'abyssal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'biolum_cyan', options: ['biolum_cyan', 'coral_rose', 'royal_amethyst'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bellRadius: { type: 'number', group: 'proportion', default: 0.42, min: 0.34, max: 0.52, step: 0.02 },
        tentacleLength: { type: 'number', group: 'proportion', default: 0.95, min: 0.65, max: 1.25, step: 0.10 },
        hasCrownFrills: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Abyssal Moon Jelly', values: { colorway: 'biolum_cyan', accentColor: '', bellRadius: 0.42, tentacleLength: 0.95, hasCrownFrills: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Reef Medusae Pup', values: { colorway: 'coral_rose', accentColor: '', bellRadius: 0.34, tentacleLength: 0.65, hasCrownFrills: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Empress Jelly', values: { colorway: 'royal_amethyst', accentColor: '', bellRadius: 0.52, tentacleLength: 1.25, hasCrownFrills: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Deep Trench Glow', values: { colorway: 'biolum_cyan', accentColor: '#00E5FF', bellRadius: 0.44, tentacleLength: 1.05, hasCrownFrills: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sunlit Coral Bell', values: { colorway: 'coral_rose', accentColor: '#FF9E2C', bellRadius: 0.48, tentacleLength: 0.75, hasCrownFrills: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['abyssal_anglerfish', 'bioluminescent_coral_reef', 'manta_ray_glider', 'deep_sea_nautilus'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, rand, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        makeLatheProfile, makeSmoothBlob, makeTaperedTube, makeCurvedPatch, makeFaceted,
        buildStylizedEye, makeSkinnedTube, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['biolum_cyan', 'coral_rose', 'royal_amethyst'], 'biolum_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bellRadius = clamp(options.bellRadius, 0.34, 0.52, 0.42);
    const tentacleLength = clamp(options.tentacleLength, 0.65, 1.25, 0.95);
    const hasCrownFrills = options.hasCrownFrills !== undefined ? Boolean(options.hasCrownFrills) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bellRadius, tentacleLength, hasCrownFrills, nightMode, scale: S });

    const PALETTES = {
        biolum_cyan: {
            bell: '#8FD3F4',
            core: '#256B8A',
            frill: '#5BB8D9',
            tentacle: '#3B95B8',
            pearl: '#E6F7FF',
            glow: '#00E5FF',
            iris: '#00E5FF'
        },
        coral_rose: {
            bell: '#FFB8C6',
            core: '#C94A6A',
            frill: '#F28B9D',
            tentacle: '#DE6680',
            pearl: '#FFF0E6',
            glow: '#FF9E2C',
            iris: '#FF9E2C'
        },
        royal_amethyst: {
            bell: '#C9A8FF',
            core: '#4D337A',
            frill: '#8B66CC',
            tentacle: '#6A4BA8',
            pearl: '#F2E6FF',
            glow: '#FF3B6B',
            iris: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.biolum_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBell = bellRadius * S;
    const bellH = rBell * 0.84;
    const rCore = rBell * 0.72;
    const coreH = bellH * 0.74;
    const tentLen = tentacleLength * S;
    const bellOffsetY = tentLen * 0.24;

    const L = strictLayout({
        S,
        rBell,
        bellH,
        rCore,
        coreH,
        tentLen,
        bellOffsetY,
        manubriumY: 0.02 * S,
        manubriumBotY: -0.14 * S,
        rEye: 0.044 * S,
        hasCrownFrills
    });

    const matBell = makeMat('mat_jelly_bell', 'glass_clear', {
        color: pal.bell,
        roughness: 0.12,
        metalness: 0.10,
        transparent: true,
        opacity: 0.46,
        depthWrite: false,
        side: THREE.FrontSide,
        transparentLayer: 'outer',
        hdrClearcoat: 0.85,
        hdrClearcoatRoughness: 0.08
    });
    const matCore = makeMat('mat_jelly_core', 'organic_skin', {
        color: pal.core,
        roughness: 0.44,
        metalness: 0.04,
        aoMode: 'warm',
        microKind: 'hide_wrinkle'
    });
    const matFrill = makeMat('mat_jelly_frill', 'cloth_accent', {
        color: pal.frill,
        roughness: 0.62,
        metalness: 0.02,
        aoMode: 'warm',
        microKind: 'cloth_fold'
    });
    const matTentacle = makeMat('mat_jelly_tentacle', 'secondary_trim', {
        color: pal.tentacle,
        roughness: 0.50,
        metalness: 0.04,
        aoMode: 'warm'
    });
    const matPearl = makeMat('mat_jelly_pearl', 'metal_hardware', {
        color: pal.pearl,
        roughness: 0.24,
        metalness: 0.54,
        hdrMetalness: 0.82
    });
    const matBlush = makeMat('mat_jelly_blush', 'organic_skin', {
        color: '#FF8A80',
        roughness: 0.46,
        metalness: 0.02
    });
    const matGlow = makeMat('mat_jelly_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.10,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrownDecal = makeCanvasDecal('mat_jelly_crown_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.82, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.fillStyle = i % 2 === 0 ? glowHex : '#FFF6E5';
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * rad * 0.56, cy + Math.sin(a) * rad * 0.56, w * 0.055, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.08, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.20,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.15 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.biolum_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_jelly_bell) matByName.mat_jelly_bell.color.set(p.bell);
        if (matByName.mat_jelly_core) matByName.mat_jelly_core.color.set(p.core);
        if (matByName.mat_jelly_frill) matByName.mat_jelly_frill.color.set(p.frill);
        if (matByName.mat_jelly_tentacle) matByName.mat_jelly_tentacle.color.set(p.tentacle);
        if (matByName.mat_jelly_pearl) matByName.mat_jelly_pearl.color.set(p.pearl);
        if (matByName.mat_jelly_glow) {
            matByName.mat_jelly_glow.color.set(g);
            setDayEmissive(matByName.mat_jelly_glow, g, 0.45);
            setNightEmissive(matByName.mat_jelly_glow, g, 1.65);
        }
        if (matByName.mat_jelly_crown_decal) {
            setDayEmissive(matByName.mat_jelly_crown_decal, g, 0.30);
            setNightEmissive(matByName.mat_jelly_crown_decal, g, 1.15);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.bellOffsetY, 0], {
        role: 'creature_root',
        kind: 'skinned_bone',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-22, 22] }
    }));

    const bellProfile = [
        [0, -0.02 * S],
        [L.rBell * 0.78, -0.015 * S],
        [L.rBell * 0.96, 0.015 * S],
        [L.rBell * 1.02, L.bellH * 0.16],
        [L.rBell * 0.96, L.bellH * 0.42],
        [L.rBell * 0.78, L.bellH * 0.72],
        [L.rBell * 0.48, L.bellH * 0.92],
        [L.rBell * 0.18, L.bellH * 0.99],
        [0, L.bellH]
    ];
    const bellGeo = makeLatheProfile(bellProfile, lodSeg(28, 16));
    const bellMesh = markNamedPart(makeMesh('jelly_bell_outer', bellGeo, matBell, false));
    bodyPivot.add(bellMesh);
    bellGeo.dispose();

    const coreProfile = [
        [0, -0.04 * S],
        [L.rCore * 0.86, -0.02 * S],
        [L.rCore * 1.0, L.coreH * 0.22],
        [L.rCore * 0.92, L.coreH * 0.56],
        [L.rCore * 0.64, L.coreH * 0.86],
        [L.rCore * 0.26, L.coreH * 0.98],
        [0, L.coreH]
    ];
    const coreGeo = makeLatheProfile(coreProfile, lodSeg(24, 14));
    const coreMesh = markNamedPart(makeMesh('jelly_inner_core', coreGeo, matCore));
    coreMesh.position.set(0, 0.03 * S, 0);
    bodyPivot.add(coreMesh);
    coreGeo.dispose();

    mountSurfaceDecal('jelly_crown_rosette', coreMesh, matCrownDecal, [L.rCore * 0.88, L.rCore * 0.88], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.005 * S,
        conformToSurface: 'auto',
        parent: bodyPivot
    });

    const crownProfile = [
        [0, 0],
        [L.rBell * 0.22, 0.005 * S],
        [L.rBell * 0.18, 0.032 * S],
        [L.rBell * 0.09, 0.052 * S],
        [0, 0.058 * S]
    ];
    const crownGeo = makeLatheProfile(crownProfile, lodSeg(16, 10));
    const crownMesh = markNamedPart(makeMesh('jelly_crown_cap', crownGeo, matPearl));
    crownMesh.position.set(0, L.bellH - 0.018 * S, 0);
    bodyPivot.add(crownMesh);
    crownGeo.dispose();

    const manubriumProfile = [
        [0, L.manubriumBotY],
        [L.rCore * 0.28, L.manubriumBotY + 0.02 * S],
        [L.rCore * 0.22, -0.05 * S],
        [L.rCore * 0.36, 0.04 * S],
        [0, 0.07 * S]
    ];
    const manubriumGeo = makeLatheProfile(manubriumProfile, lodSeg(16, 10));
    const manubriumMesh = markNamedPart(makeMesh('jelly_manubrium_hub', manubriumGeo, matFrill));
    bodyPivot.add(manubriumMesh);
    manubriumGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const gx = Math.cos(ang) * L.rCore * 0.44;
        const gz = Math.sin(ang) * L.rCore * 0.44;
        const gy = L.coreH * 0.62;
        const rLoop = L.rCore * 0.18;
        const pts = [];
        for (let k = 0; k <= 8; k++) {
            const a = (k / 8) * Math.PI * 1.65 - Math.PI * 0.825 + ang;
            pts.push([gx + Math.cos(a) * rLoop, gy + Math.sin(k * 0.6) * 0.012 * S, gz + Math.sin(a) * rLoop]);
        }
        const gonadGeo = makeTaperedTube(pts, [0.012 * S, 0.022 * S, 0.012 * S], 10, 6);
        bodyPivot.add(makeMesh(`jelly_gonad_${i}`, gonadGeo, matGlow, false));
        gonadGeo.dispose();
    }

    const lappetCount = 8;
    for (let i = 0; i < lappetCount; i++) {
        const ang = (i / lappetCount) * Math.PI * 2;
        const lx = Math.cos(ang) * (L.rBell * 0.89);
        const lz = Math.sin(ang) * (L.rBell * 0.89);
        const lappetGeo = makeSmoothBlob(L.rBell * 0.22, {
            wSeg: lodSeg(10, 8),
            hSeg: lodSeg(8, 6),
            amp: 0.08,
            scaleX: 1.18,
            scaleY: 0.52,
            scaleZ: 0.88,
            seed: 41 + i * 7
        });
        const lappet = makeMesh(`jelly_lappet_${i}`, lappetGeo, matFrill);
        lappet.position.set(lx, 0.005 * S, lz);
        lappet.rotation.y = -ang + Math.PI * 0.5;
        lappet.rotation.x = 0.16 + (rand() - 0.5) * 0.06;
        bodyPivot.add(lappet);
        lappetGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeRes = buildStylizedEye(`jelly_eye_${side}`, {
            radius: L.rEye,
            irisColor: pal.iris,
            scleraColor: '#0E1B2B',
            pupilShape: 'round',
            highlightStyle: 'anime_dual',
            showLash: true
        });
        eyeRes.group.position.set(sgn * L.rCore * 0.36, L.coreH * 0.34, L.rCore * 0.86);
        eyeRes.group.rotation.y = sgn * 0.28;
        eyeRes.group.rotation.x = -0.06;
        bodyPivot.add(eyeRes.group);

        const blushGeo = makeSmoothBlob(L.rEye * 0.58, { wSeg: 8, hSeg: 6, scaleX: 1.35, scaleY: 0.65, scaleZ: 0.45, seed: 11 + sgn });
        const blush = makeMesh(`jelly_blush_${side}`, blushGeo, matBlush, false);
        blush.position.set(sgn * L.rCore * 0.52, L.coreH * 0.21, L.rCore * 0.82);
        blush.rotation.y = sgn * 0.42;
        bodyPivot.add(blush);
        blushGeo.dispose();
    }

    const smileGeo = makeTaperedTube([
        [-L.rCore * 0.11, L.coreH * 0.24, L.rCore * 0.94],
        [0, L.coreH * 0.20, L.rCore * 0.97],
        [L.rCore * 0.11, L.coreH * 0.24, L.rCore * 0.94]
    ], [0.006 * S, 0.009 * S, 0.006 * S], 8, 6);
    bodyPivot.add(makeMesh('jelly_smile', smileGeo, matPearl, false));
    smileGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, [sgn * L.rBell * 0.84, 0.02 * S, 0], {
            role: 'pectoral_fin',
            order: 'XYZ',
            axes: ['y', 'z'],
            limitsDeg: { y: [-24, 24], z: [-28, 28] }
        }));
        const skirtGeo = makeCurvedPatch(L.rBell * 0.56, L.rBell * 0.42, 0.016 * S, sgn * 1.4, 0.6, { segX: 8, segY: 6, oval: 0.88 });
        const skirt = makeMesh(`jelly_fin_skirt_${side}`, skirtGeo, matFrill);
        skirt.position.set(sgn * L.rBell * 0.10, -L.rBell * 0.12, 0);
        skirt.rotation.y = sgn * Math.PI * 0.5;
        skirt.rotation.z = sgn * 0.34;
        finPivot.add(skirt);
        skirtGeo.dispose();

        const trimGeo = makeTaperedTube([
            [-sgn * 0.02 * S, 0, L.rBell * 0.22],
            [sgn * L.rBell * 0.22, -L.rBell * 0.20, 0],
            [-sgn * 0.02 * S, 0, -L.rBell * 0.22]
        ], [0.009 * S, 0.015 * S, 0.009 * S], 10, 6);
        finPivot.add(makeMesh(`jelly_fin_rim_${side}`, trimGeo, matGlow, false));
        trimGeo.dispose();
    }

    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, L.manubriumBotY + 0.04 * S, 0], {
        role: 'tail_base',
        kind: 'skinned_bone',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 28], y: [-35, 35], z: [-28, 28] }
    }));

    const heroRibbonPts = [
        [0, 0.04 * S, 0],
        [0.03 * S, -L.tentLen * 0.22, -0.02 * S],
        [-0.04 * S, -L.tentLen * 0.48, 0.03 * S],
        [0.03 * S, -L.tentLen * 0.74, -0.03 * S],
        [-0.02 * S, -L.tentLen * 0.94, 0.01 * S]
    ];
    const heroTail = makeSkinnedTube('jelly_oral_hero', heroRibbonPts, [0.044 * S, 0.052 * S, 0.040 * S, 0.026 * S, 0.010 * S], matFrill, {
        boneCount: 3,
        bonePrefix: 'tail',
        parent: tailPivot,
        pinRoot: true,
        tubularSeg: lodSeg(18, 12),
        radialSeg: 6,
        profile: 'ribbon',
        aspect: 2.1,
        normalHint: [1, 0, 0]
    });
    for (const b of heroTail.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-30, 30], z: [-30, 30] } });
    }

    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2 + 0.4;
        const rOff = L.rCore * 0.22;
        const lenScale = i === 0 ? 0.92 : 0.78;
        const armPts = [];
        for (let k = 0; k <= 5; k++) {
            const t = k / 5;
            const wave = Math.sin(t * Math.PI * 2.2 + i * 1.4) * (0.045 * S) * (0.3 + t);
            const sx = Math.cos(ang) * (rOff + t * 0.08 * S) + Math.cos(ang + Math.PI * 0.5) * wave;
            const sz = Math.sin(ang) * (rOff + t * 0.08 * S) + Math.sin(ang + Math.PI * 0.5) * wave;
            armPts.push([sx, 0.03 * S - t * L.tentLen * lenScale, sz]);
        }
        const armGeo = makeTaperedTube(armPts, [0.028 * S, 0.034 * S, 0.024 * S, 0.010 * S], lodSeg(14, 10), 6, {
            profile: 'ribbon',
            aspect: 1.9,
            normalHint: [Math.cos(ang), 0, Math.sin(ang)]
        });
        tailPivot.add(makeMesh(`jelly_oral_arm_${i}`, armGeo, matFrill));
        armGeo.dispose();
    }

    const tentCount = 6;
    for (let i = 0; i < tentCount; i++) {
        const ang = (i / tentCount) * Math.PI * 2 + 0.26;
        const isHeroLong = i === 1;
        const tLen = L.tentLen * (isHeroLong ? 1.06 : (0.76 + (i % 2) * 0.14));
        const rStart = L.rBell * 0.76;
        const tPts = [];
        for (let k = 0; k <= 5; k++) {
            const t = k / 5;
            const sway = Math.sin(t * Math.PI * 2.0 + i * 1.1) * (0.055 * S) * t;
            const rCur = rStart * (1 - t * 0.26);
            const tx = Math.cos(ang) * rCur - Math.sin(ang) * sway;
            const tz = Math.sin(ang) * rCur + Math.cos(ang) * sway;
            tPts.push([tx, 0.02 * S - t * tLen, tz]);
        }
        const tGeo = makeTaperedTube(tPts, [0.018 * S, 0.014 * S, 0.010 * S, 0.006 * S], lodSeg(14, 10), 6);
        bodyPivot.add(makeMesh(`jelly_tentacle_${i}`, tGeo, matTentacle));
        tGeo.dispose();

        const tipPt = tPts[tPts.length - 1];
        const beadGeo = makeFaceted(new THREE.OctahedronGeometry((isHeroLong ? 0.028 : 0.020) * S, 0));
        const bead = makeMesh(`jelly_tip_bead_${i}`, beadGeo, matGlow, false);
        bead.position.set(tipPt[0], tipPt[1] + 0.006 * S, tipPt[2]);
        bodyPivot.add(bead);
        beadGeo.dispose();
    }

    if (L.hasCrownFrills) {
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            const ribPts = [
                [Math.cos(ang) * L.rBell * 0.14, L.bellH * 0.96, Math.sin(ang) * L.rBell * 0.14],
                [Math.cos(ang) * L.rBell * 0.56, L.bellH * 0.84, Math.sin(ang) * L.rBell * 0.56],
                [Math.cos(ang) * L.rBell * 0.88, L.bellH * 0.46, Math.sin(ang) * L.rBell * 0.88],
                [Math.cos(ang) * L.rBell * 0.94, 0.03 * S, Math.sin(ang) * L.rBell * 0.94]
            ];
            const ribGeo = makeTaperedTube(ribPts, [0.006 * S, 0.009 * S, 0.008 * S, 0.005 * S], 10, 5);
            bodyPivot.add(makeMesh(`jelly_radial_rib_${i}`, ribGeo, matGlow, false));
            ribGeo.dispose();
        }

        const asymAng = 2.25;
        const ax = Math.cos(asymAng) * L.rBell * 0.68;
        const az = Math.sin(asymAng) * L.rBell * 0.68;
        const ay = L.bellH * 0.66;
        const baseGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, scaleX: 1.25, scaleY: 0.55, scaleZ: 1.10, seed: 88 });
        const asymBase = makeMesh('jelly_asym_coral_base', baseGeo, matFrill);
        asymBase.position.set(ax, ay, az);
        asymBase.rotation.set(0.32, -asymAng, -0.36);
        bodyPivot.add(asymBase);
        baseGeo.dispose();

        for (let p = 0; p < 2; p++) {
            const rP = (p === 0 ? 0.036 : 0.024) * S;
            const pearlGeo = makeSmoothBlob(rP, { wSeg: 10, hSeg: 8, amp: 0.02, seed: 91 + p });
            const pearl = makeMesh(`jelly_asym_pearl_${p}`, pearlGeo, matPearl);
            pearl.position.set(ax + (p === 0 ? -0.022 : 0.032) * S, ay + (p === 0 ? 0.032 : 0.018) * S, az + (p === 0 ? 0.024 : -0.020) * S);
            bodyPivot.add(pearl);
            pearlGeo.dispose();

            const frondGeo = makeTaperedTube([
                [ax, ay, az],
                [ax + (p === 0 ? -0.05 : 0.02) * S, ay + 0.09 * S, az + (p === 0 ? 0.04 : 0.06) * S],
                [ax + (p === 0 ? -0.09 : 0.05) * S, ay + 0.14 * S, az + (p === 0 ? 0.08 : 0.10) * S]
            ], [0.014 * S, 0.010 * S, 0.005 * S], 8, 5);
            bodyPivot.add(makeMesh(`jelly_asym_frond_${p}`, frondGeo, matGlow, false));
            frondGeo.dispose();
        }
    }

    addSocket('head_top', bodyPivot, [0, L.bellH + 0.02 * S, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', bodyPivot, [0, L.manubriumBotY, L.rCore * 0.35], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider([bellMesh, coreMesh], { name: 'col_jelly_bell', type: 'sphere', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider(tailPivot, { name: 'col_jelly_tentacles', type: 'capsule', axis: 'y', parentNode: tailPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: { tailLength: Number(L.tentLen.toFixed(4)) }
    });
}