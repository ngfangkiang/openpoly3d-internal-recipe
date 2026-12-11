// Asset: octopus | Pack: underwater | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Reef Octopus: bulbous arched mantle, dumbo ear-fins, 8 skinned curl tentacles with double-row suction cups,
// horizontal-pupil glossy eyes, asymmetric jet siphon, bioluminescent blue-ring spots & optional brass diving goggles/compass satchel.

export const meta = {
    id: 'octopus',
    name: 'Reef Vinyl Octopus',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'tentacle_grasp', 'bioluminescent_rings'],
    sceneTags: ['aquatic', 'octopus', 'cephalopod', 'underwater', 'reef', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coral_tangerine', options: ['coral_tangerine', 'blue_ring_abyss', 'royal_plum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mantleSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        tentacleLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.62, max: 0.98, step: 0.06 },
        hasExplorerGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Coral Reef Explorer',
            values: { colorway: 'coral_tangerine', accentColor: '', mantleSize: 1.0, tentacleLength: 0.78, hasExplorerGear: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Baby Tidepool Octo',
            values: { colorway: 'coral_tangerine', accentColor: '', mantleSize: 0.85, tentacleLength: 0.62, hasExplorerGear: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Kraken Sovereign',
            values: { colorway: 'royal_plum', accentColor: '', mantleSize: 1.20, tentacleLength: 0.98, hasExplorerGear: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Bioluminescent Blue-Ring',
            values: { colorway: 'blue_ring_abyss', accentColor: '#00E5FF', mantleSize: 1.05, tentacleLength: 0.84, hasExplorerGear: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wild Deep-Sea Drifter',
            values: { colorway: 'royal_plum', accentColor: '#FF9E2C', mantleSize: 1.10, tentacleLength: 0.92, hasExplorerGear: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['coral_reef_cluster', 'abyssal_anglerfish', 'sunken_treasure_chest', 'nautilus_submarine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeRoundedBox, makeSmoothBlob,
        buildStylizedEye, buildCreatureFin, makeSkinnedTube,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coral_tangerine', 'blue_ring_abyss', 'royal_plum'], 'coral_tangerine');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mantleSize = clamp(options.mantleSize, 0.85, 1.20, 1.0);
    const tentacleLength = clamp(options.tentacleLength, 0.62, 0.98, 0.78);
    const hasExplorerGear = options.hasExplorerGear !== undefined ? Boolean(options.hasExplorerGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, mantleSize, tentacleLength, hasExplorerGear, nightMode, scale: S });

    const PALETTES = {
        coral_tangerine: { body: '#E85A3F', belly: '#FAD9BE', ring: '#9E2B25', blush: '#FF8A80', iris: '#1E2D3B', glow: '#FF9E2C' },
        blue_ring_abyss: { body: '#D99B38', belly: '#F7E3B8', ring: '#1B2A4A', blush: '#E57A6B', iris: '#0B1926', glow: '#00E5FF' },
        royal_plum: { body: '#6D3B8E', belly: '#E2C8EB', ring: '#341A4E', blush: '#F48FB1', iris: '#1D142E', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.coral_tangerine;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rHead: 0.24 * S,
        headH: 0.26 * S,
        rMantle: 0.30 * mantleSize * S,
        mantleH: 0.56 * mantleSize * S,
        mantleTiltZ: -0.15 * mantleSize * S,
        rEye: 0.068 * S,
        finSpan: 0.22 * mantleSize * S,
        tentacleLen: tentacleLength * S,
        rTentacleBase: 0.064 * S,
        rTentacleTip: 0.015 * S,
        rWeb: 0.27 * S,
        rGoggle: 0.062 * S,
        rCompass: 0.054 * S,
        hasExplorerGear
    });

    const matBody = makeMat('mat_octo_body', 'organic_skin', {
        color: pal.body, roughness: 0.42, metalness: 0.04, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_octo_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.52, metalness: 0.02, aoMode: 'warm'
    });
    const matRing = makeMat('mat_octo_ring', 'secondary_trim', {
        color: pal.ring, roughness: 0.46, metalness: 0.04
    });
    const matBlush = makeMat('mat_octo_blush', 'organic_skin', {
        color: pal.blush, roughness: 0.48, metalness: 0.02
    });
    const matBeak = makeMat('mat_octo_beak', 'secondary_trim', {
        color: '#3A2E2B', roughness: 0.34, metalness: 0.06
    });
    const matLeather = makeMat('mat_octo_leather', 'cloth_accent', {
        color: '#5A3A22', roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matBrass = makeMat('mat_octo_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_octo_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.46, depthWrite: false
    });
    const matGlow = makeMat('mat_octo_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matCompassDecal = makeCanvasDecal('mat_octo_compass_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = w * 0.03;
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            const rIn = i % 2 === 0 ? rOuter * 0.72 : rOuter * 0.82;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rIn, cy + Math.sin(a) * rIn);
            ctx.lineTo(cx + Math.cos(a) * rOuter * 0.94, cy + Math.sin(a) * rOuter * 0.94);
            ctx.stroke();
        }
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.62);
        ctx.lineTo(cx + rOuter * 0.14, cy);
        ctx.lineTo(cx - rOuter * 0.14, cy);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#2E333B';
        ctx.beginPath();
        ctx.moveTo(cx, cy + rOuter * 0.62);
        ctx.lineTo(cx + rOuter * 0.14, cy);
        ctx.lineTo(cx - rOuter * 0.14, cy);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#5A3A22';
        ctx.font = `bold ${Math.round(w * 0.12)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('N', cx, cy - rOuter * 0.76, w * 0.25);
    }, {
        size: 256, clipCircle: true, roughness: 0.24, metalness: 0.05,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.45
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coral_tangerine;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_octo_body) matByName.mat_octo_body.color.set(p.body);
        if (matByName.mat_octo_belly) matByName.mat_octo_belly.color.set(p.belly);
        if (matByName.mat_octo_ring) matByName.mat_octo_ring.color.set(p.ring);
        if (matByName.mat_octo_blush) matByName.mat_octo_blush.color.set(p.blush);
        if (matByName.mat_octo_glow) {
            matByName.mat_octo_glow.color.set(g);
            setDayEmissive(matByName.mat_octo_glow, g, 0.35);
            setNightEmissive(matByName.mat_octo_glow, g, 1.65);
        }
        if (matByName.mat_octo_compass_decal) {
            setNightEmissive(matByName.mat_octo_compass_decal, g, 0.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, -0.02 * S, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-22, 22] }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.11 * S],
        [L.rWeb * 0.62, -0.105 * S],
        [L.rWeb * 0.96, -0.065 * S],
        [L.rHead * 1.04, 0.01 * S],
        [L.rHead * 0.94, 0.11 * S],
        [L.rHead * 0.72, 0.16 * S],
        [0, 0.175 * S]
    ], lodSeg(16, 10), [1.04, 1.0, 1.02]);
    bodyPivot.add(markNamedPart(makeMesh('octopus_head_hub', hubGeo, matBody)));
    hubGeo.dispose();

    const webGeo = makeLatheProfile([
        [0, -0.125 * S],
        [L.rWeb * 0.48, -0.120 * S],
        [L.rWeb * 0.88, -0.095 * S],
        [L.rWeb * 1.02, -0.062 * S],
        [L.rWeb * 0.82, -0.048 * S],
        [0, -0.045 * S]
    ], lodSeg(16, 10));
    bodyPivot.add(makeMesh('octopus_ventral_web', webGeo, matBelly));
    webGeo.dispose();

    const beakGeo = makeLatheProfile([
        [0, -0.145 * S],
        [0.028 * S, -0.132 * S],
        [0.044 * S, -0.108 * S],
        [0, -0.095 * S]
    ], lodSeg(10, 8), [1.0, 1.0, 1.15]);
    bodyPivot.add(makeMesh('octopus_beak', beakGeo, matBeak));
    beakGeo.dispose();

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.04 * S, 0.02 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-28, 28], z: [-14, 14] }
    }));

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeRes = buildStylizedEye(`octopus_eye_${side}`, {
            radius: L.rEye,
            irisColor: pal.iris,
            scleraColor: '#FFFDF7',
            pupilShape: 'horizontal',
            highlightStyle: 'anime_dual',
            depthScale: 0.72,
            showLash: false,
            showEyelid: true,
            eyelidColor: pal.body,
            skinMat: matBody
        });
        eyeRes.group.position.set(sgn * 0.138 * S, 0.032 * S, 0.186 * S);
        eyeRes.group.rotation.set(-0.08, sgn * 0.38, 0);
        headPivot.add(eyeRes.group);

        const browGeo = makeTaperedTube([
            [sgn * 0.068 * S, 0.092 * S, 0.195 * S],
            [sgn * 0.136 * S, 0.114 * S, 0.190 * S],
            [sgn * 0.205 * S, 0.082 * S, 0.148 * S]
        ], [0.018 * S, 0.026 * S, 0.014 * S], lodSeg(8, 6), lodSeg(6, 5));
        headPivot.add(makeMesh(`octopus_brow_${side}`, browGeo, matBody));
        browGeo.dispose();

        const blushGeo = makeSmoothBlob(0.034 * S, { wSeg: 8, hSeg: 6, amp: 0.0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.45 });
        const blush = makeMesh(`octopus_blush_${side}`, blushGeo, matBlush);
        blush.position.set(sgn * 0.165 * S, -0.028 * S, 0.172 * S);
        blush.rotation.y = sgn * 0.56;
        headPivot.add(blush);
        blushGeo.dispose();
    }

    const siphonOffset = makeOffsetGroup(headPivot, 'siphon_offset', {
        rot: [0.18, 0.22, -1.08],
        pos: [0.215 * S, -0.015 * S, -0.045 * S]
    });
    const siphonGeo = makeLatheProfile([
        [0, 0],
        [0.056 * S, 0.008 * S],
        [0.046 * S, 0.075 * S],
        [0.054 * S, 0.125 * S],
        [0.038 * S, 0.132 * S],
        [0.024 * S, 0.088 * S],
        [0, 0.082 * S]
    ], lodSeg(12, 8));
    siphonOffset.add(markNamedPart(makeMesh('octopus_siphon', siphonGeo, matBody)));
    siphonGeo.dispose();

    const siphonRimGeo = makeLatheProfile([
        [0, 0.095 * S],
        [0.034 * S, 0.102 * S],
        [0.036 * S, 0.122 * S],
        [0, 0.116 * S]
    ], lodSeg(10, 8));
    siphonOffset.add(makeMesh('octopus_siphon_inner', siphonRimGeo, matBelly));
    siphonRimGeo.dispose();

    const mantlePivot = markNamedPart(makeBonePivot('mantle_pivot', headPivot, [0, 0.11 * S, -0.04 * S], {
        role: 'mantle_bob', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-18, 18], z: [-22, 22] }
    }));

    const mantlePath = [
        [0, -0.03 * S, 0.02 * S],
        [0, L.mantleH * 0.28, L.mantleTiltZ * 0.25],
        [0, L.mantleH * 0.62, L.mantleTiltZ * 0.72],
        [0, L.mantleH * 0.90, L.mantleTiltZ * 1.02],
        [0, L.mantleH * 1.00, L.mantleTiltZ * 1.08]
    ];
    const mantleStations = [
        { t: 0.0, profile: 'circle', scaleX: L.rMantle * 0.66, scaleY: L.rMantle * 0.68 },
        { t: 0.24, profile: 'circle', scaleX: L.rMantle * 0.92, scaleY: L.rMantle * 0.96 },
        { t: 0.56, profile: 'circle', scaleX: L.rMantle * 1.04, scaleY: L.rMantle * 1.06 },
        { t: 0.84, profile: 'circle', scaleX: L.rMantle * 0.78, scaleY: L.rMantle * 0.80 },
        { t: 1.0, profile: 'circle', scaleX: 0.008 * S, scaleY: 0.008 * S }
    ];
    const mantleGeo = makeLoftSurface(mantlePath, mantleStations, {
        tubularSeg: lodSeg(16, 10), radialSeg: lodSeg(16, 10),
        normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    mantlePivot.add(markNamedPart(makeMesh('octopus_mantle', mantleGeo, matBody)));
    mantleGeo.dispose();

    const spotCoords = [
        { pos: [0.0, L.mantleH * 0.72, L.mantleTiltZ * 0.82 - L.rMantle * 0.94], rot: [-0.28, Math.PI, 0], r: 0.056 * S },
        { pos: [L.rMantle * 0.88, L.mantleH * 0.56, L.mantleTiltZ * 0.60 + 0.04 * S], rot: [0, Math.PI * 0.45, -0.18], r: 0.048 * S },
        { pos: [-L.rMantle * 0.88, L.mantleH * 0.58, L.mantleTiltZ * 0.62 - 0.02 * S], rot: [0, -Math.PI * 0.52, 0.16], r: 0.050 * S },
        { pos: [L.rMantle * 0.62, L.mantleH * 0.82, L.mantleTiltZ * 0.90 - L.rMantle * 0.52], rot: [-0.45, Math.PI * 0.72, 0], r: 0.042 * S },
        { pos: [-L.rMantle * 0.60, L.mantleH * 0.80, L.mantleTiltZ * 0.88 + L.rMantle * 0.44], rot: [0.42, -Math.PI * 0.28, 0], r: 0.040 * S },
        { pos: [0.0, L.mantleH * 0.34, L.mantleTiltZ * 0.34 - L.rMantle * 0.94], rot: [0.12, Math.PI, 0], r: 0.044 * S }
    ];
    for (let i = 0; i < spotCoords.length; i++) {
        const sp = spotCoords[i];
        const spotGroup = makeGroup(`octopus_ring_spot_${i + 1}`);
        spotGroup.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
        spotGroup.rotation.set(sp.rot[0], sp.rot[1], sp.rot[2]);
        const outerGeo = makeLatheProfile([
            [0, -0.012 * S],
            [sp.r, -0.008 * S],
            [sp.r * 0.94, 0.010 * S],
            [0, 0.013 * S]
        ], lodSeg(12, 8));
        const outerMesh = makeMesh(`octopus_spot_ring_${i + 1}`, outerGeo, matRing);
        outerMesh.rotation.x = Math.PI * 0.5;
        spotGroup.add(outerMesh);
        outerGeo.dispose();

        const glowDotGeo = makeLatheProfile([
            [0, 0.006 * S],
            [sp.r * 0.56, 0.008 * S],
            [sp.r * 0.48, 0.016 * S],
            [0, 0.018 * S]
        ], lodSeg(10, 8));
        const glowDot = makeMesh(`octopus_spot_glow_${i + 1}`, glowDotGeo, matGlow, false);
        glowDot.rotation.x = Math.PI * 0.5;
        spotGroup.add(glowDot);
        glowDotGeo.dispose();
        mantlePivot.add(spotGroup);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, mantlePivot, [
            sgn * L.rMantle * 0.86,
            L.mantleH * 0.44,
            L.mantleTiltZ * 0.46 - 0.02 * S
        ], {
            role: 'pectoral_fin', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-28, 28], z: [-32, 32] }
        }));
        buildCreatureFin(`octopus_ear_fin_${side}`, null, matBody, {
            scale: S, placement: `pectoral_${side}`,
            zStart: 0.08 * S, zEnd: -0.10 * S,
            finSpan: L.finSpan, sweepBack: 0.08 * S,
            thickness: 0.026 * S, embed: 0.025 * S,
            rayCount: 2, rayMat: matRing, parent: finPivot
        });
    }

    for (let i = 0; i < 2; i++) {
        const bumpGeo = makeSmoothBlob((0.036 - i * 0.008) * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.1, seed: 31 + i });
        const bump = makeMesh(`octopus_mantle_papilla_${i + 1}`, bumpGeo, matRing);
        bump.position.set(-L.rMantle * (0.48 + i * 0.14), L.mantleH * (0.86 - i * 0.10), L.mantleTiltZ * 0.92 - 0.06 * S + i * 0.08 * S);
        mantlePivot.add(bump);
        bumpGeo.dispose();
    }

    if (L.hasExplorerGear) {
        const goggleRig = makeOffsetGroup(mantlePivot, 'goggles_offset', {
            rot: [-0.24, 0.04, 0.10],
            pos: [0, L.mantleH * 0.22, L.rMantle * 0.82]
        });

        const strapPts = [];
        const strapSamples = 14;
        for (let i = 0; i <= strapSamples; i++) {
            const a = (i / strapSamples) * Math.PI * 2;
            const sx = Math.sin(a) * L.rMantle * 0.98;
            const sz = Math.cos(a) * L.rMantle * 0.98 - L.rMantle * 0.82;
            const sy = -Math.cos(a) * 0.02 * S;
            strapPts.push([sx, sy, sz]);
        }
        const strapGeo = makeTaperedTube(strapPts, 0.022 * S, lodSeg(18, 12), 6, { profile: 'strap', aspect: 0.42, closed: true, normalHint: [0, 1, 0] });
        goggleRig.add(makeMesh('goggles_leather_strap', strapGeo, matLeather));
        strapGeo.dispose();

        const bridgeGeo = makeRoundedBox(0.056 * S, 0.022 * S, 0.024 * S, 0.006 * S, 2);
        const bridge = makeMesh('goggles_nose_bridge', bridgeGeo, matBrass);
        bridge.position.set(0, 0, 0.028 * S);
        goggleRig.add(bridge);
        bridgeGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const cupGroup = makeGroup(`goggle_cup_${side}`);
            cupGroup.position.set(sgn * 0.084 * S, 0, 0.018 * S);
            cupGroup.rotation.y = sgn * 0.26;
            const bezelGeo = makeLatheProfile([
                [0, -0.024 * S],
                [L.rGoggle * 1.08, -0.022 * S],
                [L.rGoggle * 1.12, 0.024 * S],
                [L.rGoggle * 0.88, 0.030 * S],
                [L.rGoggle * 0.84, 0.006 * S],
                [0, 0.004 * S]
            ], lodSeg(14, 10));
            const bezel = makeMesh(`goggle_bezel_${side}`, bezelGeo, matBrass);
            bezel.rotation.x = Math.PI * 0.5;
            cupGroup.add(bezel);
            bezelGeo.dispose();

            const lensGeo = makeLatheProfile([
                [0, 0.010 * S],
                [L.rGoggle * 0.85, 0.012 * S],
                [L.rGoggle * 0.72, 0.026 * S],
                [0, 0.032 * S]
            ], lodSeg(12, 8));
            const lens = makeMesh(`goggle_lens_${side}`, lensGeo, matGlass, false);
            lens.rotation.x = Math.PI * 0.5;
            cupGroup.add(lens);
            lensGeo.dispose();
            goggleRig.add(cupGroup);
        }

        const satchelGroup = makeOffsetGroup(bodyPivot, 'satchel_offset', {
            rot: [0.08, -Math.PI * 0.42, 0.14],
            pos: [-L.rHead * 0.96, 0.02 * S, -0.02 * S]
        });
        const pouchGeo = makeRoundedBox(0.115 * S, 0.105 * S, 0.068 * S, 0.022 * S, 3);
        satchelGroup.add(makeMesh('explorer_satchel_pouch', pouchGeo, matLeather));
        pouchGeo.dispose();

        const compassHousingGeo = makeLatheProfile([
            [0, -0.014 * S],
            [L.rCompass, -0.012 * S],
            [L.rCompass * 1.04, 0.012 * S],
            [L.rCompass * 0.86, 0.016 * S],
            [0, 0.016 * S]
        ], lodSeg(14, 10));
        const compassHousing = makeMesh('explorer_compass_casing', compassHousingGeo, matBrass);
        compassHousing.rotation.x = Math.PI * 0.5;
        compassHousing.position.set(0, 0.004 * S, 0.036 * S);
        satchelGroup.add(compassHousing);
        compassHousingGeo.dispose();

        mountSurfaceDecal('explorer_compass_face', compassHousing, matCompassDecal, [L.rCompass * 1.48, L.rCompass * 1.48], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: compassHousing
        });
    }

    const rCupOuter = 0.022 * S;
    const cupGeo = makeLatheProfile([
        [0, 0],
        [rCupOuter * 0.62, 0.002 * S],
        [rCupOuter, 0.010 * S],
        [rCupOuter * 0.84, 0.017 * S],
        [rCupOuter * 0.48, 0.012 * S],
        [0, 0.010 * S]
    ], lodSeg(8, 6));

    const tentacleSpecs = [
        { side: 'l', idx: 1, angDeg: 22, lift: 0.06, curl: 1.05 },
        { side: 'l', idx: 2, angDeg: 67, lift: 0.01, curl: 0.96 },
        { side: 'l', idx: 3, angDeg: 112, lift: -0.02, curl: 1.02 },
        { side: 'l', idx: 4, angDeg: 157, lift: -0.04, curl: 0.92 },
        { side: 'r', idx: 1, angDeg: -22, lift: 0.11, curl: 1.12 },
        { side: 'r', idx: 2, angDeg: -67, lift: 0.02, curl: 0.98 },
        { side: 'r', idx: 3, angDeg: -112, lift: -0.01, curl: 1.04 },
        { side: 'r', idx: 4, angDeg: -157, lift: -0.03, curl: 0.94 }
    ];

    let gripTipBone = null;

    for (const ts of tentacleSpecs) {
        const rad = (ts.angDeg * Math.PI) / 180;
        const dirX = Math.sin(rad);
        const dirZ = Math.cos(rad);
        const jitter = (rand() - 0.5) * 0.04 * S;
        const rootX = dirX * L.rWeb * 0.72;
        const rootZ = dirZ * L.rWeb * 0.72;
        const rootY = -0.072 * S;

        const tPivotName = `tentacle_${ts.side}${ts.idx}_pivot`;
        const tPivot = markNamedPart(makeBonePivot(tPivotName, bodyPivot, [rootX, rootY, rootZ], {
            role: 'tentacle_curl', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-35, 35], y: [-28, 28], z: [-28, 28] }
        }));

        const reach = L.tentacleLen * ts.curl;
        const perpX = dirZ * (ts.side === 'l' ? 1 : -1);
        const perpZ = -dirX * (ts.side === 'l' ? 1 : -1);

        const pts = [
            [-dirX * 0.035 * S, 0.025 * S, -dirZ * 0.035 * S],
            [dirX * reach * 0.24, -0.065 * S + ts.lift * 0.3 * S, dirZ * reach * 0.24],
            [dirX * reach * 0.56 + perpX * 0.05 * S, -0.175 * S + ts.lift * 0.6 * S + jitter, dirZ * reach * 0.56 + perpZ * 0.05 * S],
            [dirX * reach * 0.80 + perpX * 0.11 * S, -0.135 * S + ts.lift * 1.0 * S, dirZ * reach * 0.80 + perpZ * 0.11 * S],
            [dirX * reach * 0.72 + perpX * 0.14 * S, -0.035 * S + ts.lift * 1.35 * S, dirZ * reach * 0.72 + perpZ * 0.14 * S]
        ];
        const radii = [
            L.rTentacleBase * 0.96,
            L.rTentacleBase * 0.88,
            L.rTentacleBase * 0.62,
            L.rTentacleBase * 0.36,
            L.rTentacleTip
        ];

        const tRes = makeSkinnedTube(`octopus_tentacle_${ts.side}${ts.idx}`, pts, radii, matBody, {
            boneCount: 3, bonePrefix: `tentacle_${ts.side}${ts.idx}`, parent: tPivot,
            pinRoot: true, tubularSeg: lodSeg(12, 8), radialSeg: lodSeg(8, 6)
        });

        for (const b of tRes.bones) {
            registerJoint(b, {
                role: 'tentacle_curl', kind: 'skinned_bone', order: 'XYZ',
                axes: ['x', 'y', 'z'], limitsDeg: { x: [-30, 30], y: [-24, 24], z: [-24, 24] }
            });
        }

        if (ts.side === 'r' && ts.idx === 1) {
            gripTipBone = tRes.tipBone;
        }

        const cupDefs = [
            { boneIdx: 0, localPos: [dirX * reach * 0.16, -0.088 * S, dirZ * reach * 0.16], cupScale: 1.05 },
            { boneIdx: 1, localPos: [dirX * reach * 0.10 + perpX * 0.015 * S, -0.056 * S, dirZ * reach * 0.10 + perpZ * 0.015 * S], cupScale: 0.88 },
            { boneIdx: 1, localPos: [dirX * reach * 0.22 + perpX * 0.032 * S, -0.050 * S, dirZ * reach * 0.22 + perpZ * 0.032 * S], cupScale: 0.74 },
            { boneIdx: 2, localPos: [dirX * reach * 0.08 + perpX * 0.018 * S, -0.022 * S, dirZ * reach * 0.08 + perpZ * 0.018 * S], cupScale: 0.58 }
        ];
        for (let c = 0; c < cupDefs.length; c++) {
            const cd = cupDefs[c];
            const hostBone = tRes.bones[Math.min(cd.boneIdx, tRes.bones.length - 1)];
            const cup = makeMesh(`octopus_sucker_${ts.side}${ts.idx}_${c + 1}`, cupGeo, matBelly, false);
            cup.position.set(cd.localPos[0], cd.localPos[1], cd.localPos[2]);
            cup.rotation.x = Math.PI;
            cup.scale.setScalar(cd.cupScale);
            hostBone.add(cup);
        }
    }
    cupGeo.dispose();

    addSocket('head_top', mantlePivot, [0, L.mantleH * 0.98, L.mantleTiltZ * 1.05], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', bodyPivot, [0, -0.145 * S, 0.04 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    if (gripTipBone) {
        addSocket('tentacle_grip_r', gripTipBone, [0, 0.02 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tool'] });
    }

    addAutoCollider(mantlePivot, { name: 'col_octopus_mantle', type: 'sphere', parentNode: mantlePivot, layer: 'creature' });
    addAutoCollider(animGroup, { name: 'col_octopus_body', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            tentacleLength: Number(L.tentacleLen.toFixed(4)),
            finSpan: Number(L.finSpan.toFixed(4))
        }
    });
}