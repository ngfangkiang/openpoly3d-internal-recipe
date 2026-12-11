// Asset: giant_floating_jellyfish | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (02C aquatic_flyer) | Rig: aquatic_flyer | Pivot: center (locked)
// Translucent layered dome, bioluminescent heart core, lateral lappet fins & skinned oral tentacles

export const meta = {
    id: 'giant_floating_jellyfish',
    name: 'Giant Floating Jellyfish',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'bioluminescent_lure', 'floating_leviathan'],
    sceneTags: ['aquatic', 'jellyfish', 'underwater', 'bioluminescent', 'abyssal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'biolum_azure', options: ['biolum_azure', 'moon_orchid', 'solar_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bellRadius: { type: 'number', group: 'proportion', default: 0.68, min: 0.54, max: 0.86, step: 0.08 },
        tentacleLength: { type: 'number', group: 'proportion', default: 1.35, min: 0.95, max: 1.75, step: 0.20 },
        hasCrownFrill: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Abyssal Moon Jelly', values: { colorway: 'biolum_azure', accentColor: '', bellRadius: 0.68, tentacleLength: 1.35, hasCrownFrill: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Reef Driftling', values: { colorway: 'moon_orchid', accentColor: '', bellRadius: 0.54, tentacleLength: 0.95, hasCrownFrill: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Sun Medusae', values: { colorway: 'solar_amber', accentColor: '', bellRadius: 0.86, tentacleLength: 1.75, hasCrownFrill: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Midnight Bloom', values: { colorway: 'biolum_azure', accentColor: '#00E5FF', bellRadius: 0.72, tentacleLength: 1.45, hasCrownFrill: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Orchid Bell Glider', values: { colorway: 'moon_orchid', accentColor: '#FF3B6B', bellRadius: 0.78, tentacleLength: 1.15, hasCrownFrill: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['abyssal_angler_leviathan', 'bioluminescent_coral_spire', 'deep_sea_manta_mount', 'sunken_pearl_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeCurvedPatch, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        makeSkinnedTube, buildCreatureFin,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['biolum_azure', 'moon_orchid', 'solar_amber'], 'biolum_azure');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bellRadius = clamp(options.bellRadius, 0.54, 0.86, 0.68);
    const tentacleLength = clamp(options.tentacleLength, 0.95, 1.75, 1.35);
    const hasCrownFrill = options.hasCrownFrill !== undefined ? Boolean(options.hasCrownFrill) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bellRadius, tentacleLength, hasCrownFrill, nightMode, scale: S });

    const PALETTES = {
        biolum_azure: { bell: '#8FD3F4', mantle: '#266996', frill: '#4697C4', rib: '#1B4B72', crust: '#7A828E', glow: '#00E5FF' },
        moon_orchid: { bell: '#E2B4F5', mantle: '#7A3B8F', frill: '#B366CC', rib: '#502363', crust: '#8A8496', glow: '#FF3B6B' },
        solar_amber: { bell: '#FDE09B', mantle: '#C26329', frill: '#E89B3C', rib: '#823D16', crust: '#8C7A6B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.biolum_azure;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBell = bellRadius * S;
    const bellH = bellRadius * 0.84 * S;
    const subBellY = 0.08 * S;
    const L = strictLayout({
        S,
        rBell,
        rInner: rBell * 0.82,
        bellH,
        subBellY,
        bellTopY: subBellY + bellH,
        coreY: subBellY + bellH * 0.36,
        rCore: rBell * 0.24,
        tentacleLen: tentacleLength * S,
        finSpan: rBell * 0.62,
        hasCrownFrill
    });

    const matBell = makeMat('mat_jelly_bell', 'glass_clear', {
        color: pal.bell, roughness: 0.12, metalness: 0.08,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false,
        transparentLayer: 'outer', renderOrder: 4
    });
    const matMantle = makeMat('mat_jelly_mantle', 'organic_skin', {
        color: pal.mantle, roughness: 0.44, metalness: 0.04, aoMode: 'warm'
    });
    const matFrill = makeMat('mat_jelly_frill', 'cloth_accent', {
        color: pal.frill, roughness: 0.68, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRib = makeMat('mat_jelly_rib', 'secondary_trim', {
        color: pal.rib, roughness: 0.32, metalness: 0.14
    });
    const matCrust = makeMat('mat_jelly_crust', 'stone_mineral', {
        color: pal.crust, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matGlow = makeMat('mat_jelly_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrownDecal = makeCanvasDecal('mat_jelly_crown_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.016;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.38, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * rad * 0.56, cy + Math.sin(a) * rad * 0.56, w * 0.032, 0, Math.PI * 2);
            ctx.fill();
        }
    }, {
        size: 512, clipCircle: true, roughness: 0.24, metalness: 0.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.biolum_azure;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_jelly_bell) matByName.mat_jelly_bell.color.set(p.bell);
        if (matByName.mat_jelly_mantle) matByName.mat_jelly_mantle.color.set(p.mantle);
        if (matByName.mat_jelly_frill) matByName.mat_jelly_frill.color.set(p.frill);
        if (matByName.mat_jelly_rib) matByName.mat_jelly_rib.color.set(p.rib);
        if (matByName.mat_jelly_crust) matByName.mat_jelly_crust.color.set(p.crust);
        if (matByName.mat_jelly_glow) {
            matByName.mat_jelly_glow.color.set(g);
            setDayEmissive(matByName.mat_jelly_glow, g, 0.45);
            setNightEmissive(matByName.mat_jelly_glow, g, 1.65);
        }
        if (matByName.mat_jelly_crown_decal) {
            setDayEmissive(matByName.mat_jelly_crown_decal, g, 0.25);
            setNightEmissive(matByName.mat_jelly_crown_decal, g, 1.15);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-22, 22] }
    }));

    const outerPts = [
        [0, L.subBellY + 0.04 * S],
        [L.rBell * 0.78, L.subBellY + 0.02 * S],
        [L.rBell * 0.98, L.subBellY],
        [L.rBell * 1.04, L.subBellY + L.bellH * 0.14],
        [L.rBell * 0.98, L.subBellY + L.bellH * 0.38],
        [L.rBell * 0.84, L.subBellY + L.bellH * 0.64],
        [L.rBell * 0.58, L.subBellY + L.bellH * 0.86],
        [L.rBell * 0.28, L.subBellY + L.bellH * 0.97],
        [0, L.bellTopY]
    ];
    const outerBellGeo = makeLatheProfile(outerPts, 22);
    bodyPivot.add(markNamedPart(makeMesh('jelly_outer_bell', outerBellGeo, matBell, false)));
    outerBellGeo.dispose();

    const innerPts = [
        [0, L.subBellY + 0.02 * S],
        [L.rInner * 0.86, L.subBellY + 0.04 * S],
        [L.rInner * 0.96, L.subBellY + L.bellH * 0.18],
        [L.rInner * 0.88, L.subBellY + L.bellH * 0.44],
        [L.rInner * 0.68, L.subBellY + L.bellH * 0.68],
        [L.rInner * 0.36, L.subBellY + L.bellH * 0.82],
        [0, L.subBellY + L.bellH * 0.85]
    ];
    const innerMantleGeo = makeLatheProfile(innerPts, 18);
    const innerMantleMesh = markNamedPart(makeMesh('jelly_inner_mantle', innerMantleGeo, matMantle));
    bodyPivot.add(innerMantleMesh);
    innerMantleGeo.dispose();

    mountSurfaceDecal('jelly_crown_decal', innerMantleMesh, matCrownDecal, [L.rInner * 0.76, L.rInner * 0.76], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto', parent: bodyPivot
    });

    const collarPts = [
        [0, L.subBellY - 0.03 * S],
        [L.rBell * 0.76, L.subBellY - 0.03 * S],
        [L.rBell * 0.98, L.subBellY - 0.045 * S],
        [L.rBell * 1.03, L.subBellY + 0.015 * S],
        [L.rBell * 0.95, L.subBellY + 0.065 * S],
        [L.rBell * 0.74, L.subBellY + 0.055 * S],
        [0, L.subBellY + 0.04 * S]
    ];
    const collarGeo = makeLatheProfile(collarPts, 20);
    bodyPivot.add(markNamedPart(makeMesh('jelly_rim_collar', collarGeo, matRib)));
    collarGeo.dispose();

    const manubriumPts = [
        [0, L.subBellY - 0.18 * S],
        [L.rBell * 0.20, L.subBellY - 0.16 * S],
        [L.rBell * 0.14, L.subBellY - 0.06 * S],
        [L.rBell * 0.28, L.subBellY + 0.06 * S],
        [0, L.subBellY + 0.09 * S]
    ];
    const manubriumGeo = makeLatheProfile(manubriumPts, 12);
    bodyPivot.add(markNamedPart(makeMesh('jelly_manubrium_hub', manubriumGeo, matMantle)));
    manubriumGeo.dispose();

    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const ribPts = [
            [ca * L.rInner * 0.18, L.subBellY + L.bellH * 0.82, sa * L.rInner * 0.18],
            [ca * L.rInner * 0.62, L.subBellY + L.bellH * 0.64, sa * L.rInner * 0.62],
            [ca * L.rInner * 0.94, L.subBellY + L.bellH * 0.34, sa * L.rInner * 0.94],
            [ca * L.rBell * 0.99, L.subBellY + 0.03 * S, sa * L.rBell * 0.99]
        ];
        const ribGeo = makeTaperedTube(ribPts, [0.012 * S, 0.022 * S, 0.024 * S, 0.018 * S], 10, 6, { profile: 'd_trim', normalHint: [ca, 0.3, sa] });
        bodyPivot.add(makeMesh(`jelly_rib_${i}`, ribGeo, matRib));
        ribGeo.dispose();

        const nodeGeo = makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0));
        const nodeMesh = makeMesh(`jelly_node_${i}`, nodeGeo, matGlow, false);
        nodeMesh.position.set(ca * L.rBell * 0.98, L.subBellY - 0.005 * S, sa * L.rBell * 0.98);
        bodyPivot.add(nodeMesh);
        nodeGeo.dispose();
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', bodyPivot, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.65 }
    }));
    const heartGeo = makeSmoothBlob(L.rCore * 0.72, { wSeg: 12, hSeg: 8, amp: 0.08, scaleY: 1.15, seed: 17 });
    corePivot.add(markNamedPart(makeMesh('jelly_core_heart', heartGeo, matGlow, false)));
    heartGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const tx = -sa;
        const tz = ca;
        const rLobe = L.rCore * 1.08;
        const lobePts = [
            [ca * rLobe * 0.55 - tx * rLobe * 0.48, -0.05 * S, sa * rLobe * 0.55 - tz * rLobe * 0.48],
            [ca * rLobe * 1.05, 0.06 * S, sa * rLobe * 1.05],
            [ca * rLobe * 0.55 + tx * rLobe * 0.48, -0.05 * S, sa * rLobe * 0.55 + tz * rLobe * 0.48]
        ];
        const lobeGeo = makeTaperedTube(lobePts, [0.022 * S, 0.044 * S, 0.022 * S], 10, 6);
        corePivot.add(makeMesh(`jelly_core_lobe_${i}`, lobeGeo, matFrill));
        lobeGeo.dispose();
    }

    const asymAng = 0.68;
    const asymR = L.rInner * 0.84;
    const asymY = L.subBellY + L.bellH * 0.44;
    const crestGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.1, seed: 31 });
    const crestMesh = markNamedPart(makeMesh('jelly_asym_crest_base', crestGeo, matCrust));
    crestMesh.position.set(Math.cos(asymAng) * asymR, asymY, Math.sin(asymAng) * asymR);
    crestMesh.rotation.set(0.24, -asymAng, -0.35);
    bodyPivot.add(crestMesh);
    crestGeo.dispose();

    const pearlOffsets = [
        [0.05 * S, 0.04 * S, 0.03 * S, 0.036 * S],
        [-0.04 * S, 0.05 * S, -0.02 * S, 0.028 * S],
        [0.01 * S, 0.02 * S, 0.07 * S, 0.024 * S]
    ];
    for (let i = 0; i < pearlOffsets.length; i++) {
        const [ox, oy, oz, rPearl] = pearlOffsets[i];
        const pGeo = makeSmoothBlob(rPearl, { wSeg: 8, hSeg: 6, amp: 0.04, seed: 41 + i });
        const pMesh = makeMesh(`jelly_asym_pearl_${i}`, pGeo, i === 0 ? matGlow : matRib, i !== 0);
        pMesh.position.set(crestMesh.position.x + ox, crestMesh.position.y + oy, crestMesh.position.z + oz);
        bodyPivot.add(pMesh);
        pGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, [sgn * L.rBell * 0.90, L.subBellY + 0.03 * S, 0.04 * S], {
            role: 'pectoral_fin', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-28, 28], z: [-32, 32] }
        }));
        const rootGeo = makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.2, scaleY: 0.85, seed: sgn > 0 ? 53 : 59 });
        finPivot.add(makeMesh(`jelly_fin_root_${side}`, rootGeo, matMantle));
        rootGeo.dispose();
        buildCreatureFin(`jelly_lappet_fin_${side}`, null, matFrill, {
            scale: S, placement: `pectoral_${side}`, zStart: 0.16 * S, zEnd: -0.18 * S,
            finSpan: L.finSpan, sweepBack: 0.22 * S, embed: 0.03 * S, rayCount: 3, rayMat: matGlow, parent: finPivot
        });
    }

    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, L.subBellY - 0.10 * S, 0], {
        role: 'tail_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 28], y: [-35, 35], z: [-28, 28] }
    }));
    const mainRibbonPts = [
        [0, 0.08 * S, 0],
        [0.03 * S, -L.tentacleLen * 0.28, -0.05 * S],
        [-0.04 * S, -L.tentacleLen * 0.62, -0.12 * S],
        [0.02 * S, -L.tentacleLen * 0.96, -0.06 * S]
    ];
    const tailRig = makeSkinnedTube('jelly_oral_ribbon_main', mainRibbonPts, [0.065 * S, 0.085 * S, 0.058 * S, 0.016 * S], matFrill, {
        boneCount: 4, bonePrefix: 'tail', parent: tailPivot, pinRoot: true,
        tubularSeg: 16, radialSeg: 6, profile: 'ribbon', aspect: 2.3, normalHint: [0, 0, 1]
    });
    for (const b of tailRig.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-28, 28], z: [-28, 28] } });
    }

    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2 + 0.4;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const armLen = L.tentacleLen * (0.72 + (i % 2) * 0.14);
        const armPts = [
            [ca * 0.07 * S, L.subBellY - 0.06 * S, sa * 0.07 * S],
            [ca * 0.15 * S, L.subBellY - armLen * 0.34, sa * 0.15 * S - 0.03 * S],
            [ca * 0.09 * S, L.subBellY - armLen * 0.68, sa * 0.09 * S - 0.08 * S],
            [ca * 0.14 * S, L.subBellY - armLen, sa * 0.14 * S - 0.05 * S]
        ];
        const armGeo = makeTaperedTube(armPts, [0.042 * S, 0.056 * S, 0.036 * S, 0.012 * S], 14, 6, {
            profile: 'ribbon', aspect: 1.9, twistDeg: 180, normalHint: [ca, 0, sa]
        });
        bodyPivot.add(makeMesh(`jelly_oral_arm_${i}`, armGeo, matFrill));
        armGeo.dispose();
    }

    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const rBase = L.rBell * 0.82;
        const tLen = L.tentacleLen * (0.86 + (i % 2) * 0.12);
        const tPts = [
            [ca * rBase, L.subBellY + 0.02 * S, sa * rBase],
            [ca * (rBase * 1.06), L.subBellY - tLen * 0.32, sa * (rBase * 1.06) - 0.04 * S],
            [ca * (rBase * 0.92), L.subBellY - tLen * 0.68, sa * (rBase * 0.92) - 0.10 * S],
            [ca * (rBase * 0.98), L.subBellY - tLen, sa * (rBase * 0.98) - 0.14 * S]
        ];
        const tentRig = makeSkinnedTube(`jelly_tentacle_${i}`, tPts, [0.026 * S, 0.020 * S, 0.014 * S, 0.008 * S], matMantle, {
            boneCount: 3, bonePrefix: `tent_${i}`, parent: bodyPivot, pinRoot: true, tubularSeg: 14, radialSeg: 6
        });
        const tipGeo = makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0));
        const tipMesh = makeMesh(`jelly_tentacle_tip_${i}`, tipGeo, matGlow, false);
        tipMesh.position.set(tentRig.tipLocalPos[0], tentRig.tipLocalPos[1], tentRig.tipLocalPos[2]);
        tentRig.tipBone.add(tipMesh);
        tipGeo.dispose();
    }

    if (L.hasCrownFrill) {
        const haloPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            const wave = Math.sin(a * 4) * 0.028 * S;
            haloPts.push([Math.cos(a) * L.rInner * 0.72, L.subBellY + L.bellH * 0.66 + wave, Math.sin(a) * L.rInner * 0.72]);
        }
        const haloGeo = makeTaperedTube(haloPts, 0.024 * S, 24, 6, { closed: true, profile: 'd_trim', normalHint: [0, 1, 0] });
        bodyPivot.add(markNamedPart(makeMesh('jelly_crown_halo_ring', haloGeo, matFrill)));
        haloGeo.dispose();

        for (let i = 0; i < 8; i++) {
            const ang = ((i + 0.5) / 8) * Math.PI * 2;
            const ca = Math.cos(ang);
            const sa = Math.sin(ang);
            const lappetGeo = makeCurvedPatch(L.rBell * 0.42, 0.16 * S, 0.014 * S, 1 / (L.rBell * 0.95), 0.6, { segX: 6, segY: 4, oval: 0.75 });
            const lappet = makeMesh(`jelly_frill_lappet_${i}`, lappetGeo, matFrill);
            lappet.position.set(ca * L.rBell * 0.95, L.subBellY - 0.06 * S, sa * L.rBell * 0.95);
            lappet.rotation.set((rand() - 0.5) * 0.08, -ang + Math.PI * 0.5, 0.18 + (rand() - 0.5) * 0.06);
            bodyPivot.add(lappet);
            lappetGeo.dispose();
        }

        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2;
            const ca = Math.cos(ang);
            const sa = Math.sin(ang);
            const rFil = L.rBell * 0.64;
            const fLen = L.tentacleLen * 0.64;
            const fPts = [
                [ca * rFil, L.subBellY + 0.01 * S, sa * rFil],
                [ca * (rFil * 1.12), L.subBellY - fLen * 0.48, sa * (rFil * 1.12) - 0.04 * S],
                [ca * (rFil * 0.94), L.subBellY - fLen, sa * (rFil * 0.94) - 0.09 * S]
            ];
            const fGeo = makeTaperedTube(fPts, [0.012 * S, 0.009 * S, 0.005 * S], 10, 5);
            bodyPivot.add(makeMesh(`jelly_trailing_filament_${i}`, fGeo, matRib));
            fGeo.dispose();
        }
    }

    addSocket('head_top', bodyPivot, [0, L.bellTopY, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', bodyPivot, [0, L.subBellY - 0.16 * S, 0.06 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('vfx_trail', tailRig.tipBone, tailRig.tipLocalPos, [0, 0, 0], { accepts: ['vfx_trail'] });

    addAutoCollider([innerMantleMesh], { name: 'col_jellyfish_bell', type: 'sphere', parentNode: bodyPivot, pad: 0.08 * S, layer: 'creature' });
    addAutoCollider(tailPivot, { name: 'col_jellyfish_trail', type: 'capsule', axis: 'y', parentNode: tailPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: { tailLength: Number(L.tentacleLen.toFixed(4)) }
    });
}