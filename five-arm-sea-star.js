// Asset: five_arm_sea_star | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2C aquatic_flyer) | Rig: aquatic_flyer | Pivot: center (locked)
// Unified vinyl_chibi pentaradial sea star with 5 skinned arms, dorsal ossicles, madreporite & ventral tube feet.

export const meta = {
    id: 'five_arm_sea_star',
    name: 'Five-Arm Sea Star',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'reef_dweller', 'bioluminescent_eyespot'],
    sceneTags: ['aquatic', 'starfish', 'sea_star', 'echinoderm', 'underwater', 'reef', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coral_vermilion', options: ['coral_vermilion', 'cobalt_tide', 'sunburst_ochre', 'violet_abyss'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armLength: { type: 'number', group: 'proportion', default: 0.58, min: 0.44, max: 0.76, step: 0.04 },
        armCurl: { type: 'number', group: 'proportion', default: 0.16, min: 0.02, max: 0.30, step: 0.04 },
        ornamentStyle: { type: 'select', group: 'structure', default: 'knobby_reef', options: ['knobby_reef', 'smooth_vinyl', 'crowned_coral'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Coral Reef Star', values: { colorway: 'coral_vermilion', accentColor: '', armLength: 0.58, armCurl: 0.16, ornamentStyle: 'knobby_reef', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tidepool Cushion Star', values: { colorway: 'sunburst_ochre', accentColor: '', armLength: 0.44, armCurl: 0.06, ornamentStyle: 'smooth_vinyl', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Crowned Abyssal Star', values: { colorway: 'violet_abyss', accentColor: '', armLength: 0.76, armCurl: 0.26, ornamentStyle: 'crowned_coral', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Bioluminescent Drift', values: { colorway: 'cobalt_tide', accentColor: '#00E5FF', armLength: 0.62, armCurl: 0.20, ornamentStyle: 'knobby_reef', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Royal Reef Crown', values: { colorway: 'cobalt_tide', accentColor: '#FF9E2C', armLength: 0.68, armCurl: 0.10, ornamentStyle: 'crowned_coral', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['coral_anemone_cluster', 'hermit_shell_crab', 'bioluminescent_jellyfish', 'tidepool_sea_urchin'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeLatheProfile, makeBeveledExtrude,
        makeFaceted, makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coral_vermilion', 'cobalt_tide', 'sunburst_ochre', 'violet_abyss'], 'coral_vermilion');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armLength = clamp(options.armLength, 0.44, 0.76, 0.58);
    const armCurl = clamp(options.armCurl, 0.02, 0.30, 0.16);
    const ornamentStyle = pick(options.ornamentStyle, ['knobby_reef', 'smooth_vinyl', 'crowned_coral'], 'knobby_reef');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, armLength, armCurl, ornamentStyle, nightMode, scale: S });

    const PALETTES = {
        coral_vermilion: { body: '#E0533C', under: '#F6DFC4', ossicle: '#F9B872', barnacle: '#8A857C', pearl: '#FFEBD2', glow: '#FF9E2C' },
        cobalt_tide: { body: '#2B64B8', under: '#D8E7F5', ossicle: '#76C2E8', barnacle: '#7A828E', pearl: '#EEF5FB', glow: '#00E5FF' },
        sunburst_ochre: { body: '#E59A2B', under: '#FAF0D7', ossicle: '#D9533B', barnacle: '#8B8175', pearl: '#FFF6E5', glow: '#FFE14D' },
        violet_abyss: { body: '#693B8E', under: '#E0CBEF', ossicle: '#D9669E', barnacle: '#6D687A', pearl: '#F2E6FF', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.coral_vermilion;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rDisc: 0.24 * S,
        discH: 0.16 * S,
        armRootR: 0.14 * S,
        armLen: armLength * S,
        armCurlY: armCurl * S,
        rArmBase: 0.115 * S,
        rArmMid: 0.078 * S,
        rArmTip: 0.036 * S,
        armAspect: 0.70,
        rOssicle: 0.026 * S,
        rSpine: 0.017 * S,
        rMadreporite: 0.044 * S,
        rEyeSpot: 0.019 * S,
        rTubeFoot: 0.014 * S,
        hasMarginalSpines: ornamentStyle !== 'smooth_vinyl',
        hasCoralCrown: ornamentStyle === 'crowned_coral',
        hasBarnacles: ornamentStyle !== 'smooth_vinyl'
    });

    const matBody = makeMat('mat_seastar_body', 'organic_skin', { color: pal.body, roughness: 0.44, metalness: 0.04, microKind: 'scales' });
    const matUnder = makeMat('mat_seastar_under', 'organic_skin', { color: pal.under, roughness: 0.54, metalness: 0.02 });
    const matOssicle = makeMat('mat_seastar_ossicle', 'secondary_trim', { color: pal.ossicle, roughness: 0.36, metalness: 0.06, microKind: 'horn_bone' });
    const matBarnacle = makeMat('mat_seastar_barnacle', 'stone_mineral', { color: pal.barnacle, roughness: 0.88, metalness: 0.02 });
    const matPearl = makeMat('mat_seastar_pearl', 'metal_hardware', { color: pal.pearl, roughness: 0.24, metalness: 0.44 });
    const matGlow = makeMat('mat_seastar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    const matMadreporiteDecal = makeCanvasDecal('mat_madreporite_sieve', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#F6DFC4';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#9C7A56';
        ctx.lineWidth = Math.max(2, w * 0.022);
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rad * 0.18, cy + Math.sin(a) * rad * 0.18);
            ctx.quadraticCurveTo(
                cx + Math.cos(a + 0.25) * rad * 0.55,
                cy + Math.sin(a + 0.25) * rad * 0.55,
                cx + Math.cos(a) * rad * 0.86,
                cy + Math.sin(a) * rad * 0.86
            );
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.16, 0, Math.PI * 2);
        ctx.fillStyle = '#B8926A';
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.56, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coral_vermilion;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_seastar_body) matByName.mat_seastar_body.color.set(p.body);
        if (matByName.mat_seastar_under) matByName.mat_seastar_under.color.set(p.under);
        if (matByName.mat_seastar_ossicle) matByName.mat_seastar_ossicle.color.set(p.ossicle);
        if (matByName.mat_seastar_barnacle) matByName.mat_seastar_barnacle.color.set(p.barnacle);
        if (matByName.mat_seastar_pearl) matByName.mat_seastar_pearl.color.set(p.pearl);
        if (matByName.mat_seastar_glow) {
            matByName.mat_seastar_glow.color.set(g);
            setDayEmissive(matByName.mat_seastar_glow, g, 0.35);
            setNightEmissive(matByName.mat_seastar_glow, g, 1.60);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-25, 25] }
    }));

    const discGeo = makeLatheProfile([
        [0, -L.discH * 0.42],
        [L.rDisc * 0.58, -L.discH * 0.42],
        [L.rDisc * 0.92, -L.discH * 0.26],
        [L.rDisc * 1.02, -L.discH * 0.04],
        [L.rDisc * 0.94, L.discH * 0.22],
        [L.rDisc * 0.66, L.discH * 0.46],
        [L.rDisc * 0.30, L.discH * 0.56],
        [0, L.discH * 0.58]
    ], 20);
    bodyPivot.add(markNamedPart(makeMesh('seastar_central_disc', discGeo, matBody)));
    discGeo.dispose();

    const starPts = [];
    for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        const rad = i % 2 === 0 ? L.rDisc * 0.94 : L.rDisc * 0.52;
        starPts.push([Math.sin(a) * rad, Math.cos(a) * rad]);
    }
    const aboralStarGeo = makeBeveledExtrude(starPts, L.discH * 0.22, 0.014 * S, {
        axis: 'y', cornerRadius: 0.024 * S, cornerSegments: 3, bevelSegments: 2, smoothBevel: true
    });
    const aboralStar = markNamedPart(makeMesh('seastar_aboral_star', aboralStarGeo, matOssicle));
    aboralStar.position.set(0, L.discH * 0.36, 0);
    bodyPivot.add(aboralStar);
    aboralStarGeo.dispose();

    const bossGeo = makeLatheProfile([
        [0, 0],
        [L.rOssicle * 1.65, 0],
        [L.rOssicle * 1.50, L.rOssicle * 0.72],
        [L.rOssicle * 0.85, L.rOssicle * 1.18],
        [0, L.rOssicle * 1.28]
    ], 12);
    const centralBoss = makeMesh('seastar_central_boss', bossGeo, matOssicle);
    centralBoss.position.set(0, L.discH * 0.46, 0);
    bodyPivot.add(centralBoss);
    bossGeo.dispose();

    const madreGeo = makeLatheProfile([
        [0, 0],
        [L.rMadreporite * 1.06, 0],
        [L.rMadreporite * 1.00, L.rMadreporite * 0.56],
        [L.rMadreporite * 0.88, L.rMadreporite * 0.68],
        [0, L.rMadreporite * 0.70]
    ], 14);
    const madreAng = 36 * (Math.PI / 180);
    const madreDist = L.rDisc * 0.48;
    const madreMesh = markNamedPart(makeMesh('seastar_madreporite', madreGeo, matUnder));
    madreMesh.position.set(Math.sin(madreAng) * madreDist, L.discH * 0.39, Math.cos(madreAng) * madreDist);
    madreMesh.rotation.set(0.18, 0, -0.14);
    bodyPivot.add(madreMesh);
    madreGeo.dispose();

    const madreDecalDiameter = L.rMadreporite * 1.68;
    mountSurfaceDecal('seastar_madreporite_decal', madreMesh, matMadreporiteDecal, [madreDecalDiameter, madreDecalDiameter], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: madreMesh
    });

    const oralRingGeo = makeLatheProfile([
        [0, 0],
        [L.rDisc * 0.46, 0],
        [L.rDisc * 0.44, -0.022 * S],
        [L.rDisc * 0.30, -0.030 * S],
        [L.rDisc * 0.16, -0.018 * S],
        [0, -0.016 * S]
    ], 15);
    const oralRing = markNamedPart(makeMesh('seastar_oral_ring', oralRingGeo, matUnder));
    oralRing.position.set(0, -L.discH * 0.38, 0);
    bodyPivot.add(oralRing);
    oralRingGeo.dispose();

    const oralCoreGeo = makeLatheProfile([
        [0, 0],
        [L.rDisc * 0.18, 0],
        [L.rDisc * 0.14, -0.022 * S],
        [0, -0.024 * S]
    ], 10);
    const oralCore = makeMesh('seastar_oral_core', oralCoreGeo, matOssicle);
    oralCore.position.set(0, -L.discH * 0.40, 0);
    bodyPivot.add(oralCore);
    oralCoreGeo.dispose();

    const ossicleGeo = makeLatheProfile([
        [0, 0],
        [L.rOssicle * 1.05, 0],
        [L.rOssicle * 0.94, L.rOssicle * 0.68],
        [L.rOssicle * 0.52, L.rOssicle * 1.12],
        [0, L.rOssicle * 1.22]
    ], 8);
    const spineGeo = makeLatheProfile([
        [0, 0],
        [L.rSpine * 1.10, 0],
        [L.rSpine * 0.72, L.rSpine * 1.35],
        [L.rSpine * 0.28, L.rSpine * 2.10],
        [0, L.rSpine * 2.25]
    ], 8);
    const tubeFootGeo = makeLatheProfile([
        [0, 0],
        [L.rTubeFoot * 0.95, 0],
        [L.rTubeFoot * 0.78, -L.rTubeFoot * 1.50],
        [L.rTubeFoot * 1.12, -L.rTubeFoot * 1.95],
        [0, -L.rTubeFoot * 2.05]
    ], 8);
    const eyeSpotGeo = makeFaceted(new THREE.OctahedronGeometry(L.rEyeSpot, 0));

    const ARM_DEFS = [
        { pivotName: 'arm_front_pivot', prefix: 'arm_front', angleDeg: 0, wavePhase: 0.0, role: 'arm_flex' },
        { pivotName: 'fin_l_pivot', prefix: 'fin_l', angleDeg: 72, wavePhase: 0.35, role: 'pectoral_fin' },
        { pivotName: 'arm_rear_l_pivot', prefix: 'arm_rear_l', angleDeg: 144, wavePhase: -0.25, role: 'arm_flex' },
        { pivotName: 'arm_rear_r_pivot', prefix: 'arm_rear_r', angleDeg: -144, wavePhase: 0.25, role: 'arm_flex' },
        { pivotName: 'fin_r_pivot', prefix: 'fin_r', angleDeg: -72, wavePhase: -0.35, role: 'pectoral_fin' }
    ];

    for (let i = 0; i < ARM_DEFS.length; i++) {
        const def = ARM_DEFS[i];
        const ang = def.angleDeg * (Math.PI / 180);
        const dx = Math.sin(ang);
        const dz = Math.cos(ang);
        const px = dz;
        const pz = -dx;

        const armPivot = markNamedPart(makeBonePivot(def.pivotName, bodyPivot, [dx * L.armRootR, 0, dz * L.armRootR], {
            role: def.role, kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-30, 30], y: [-22, 22], z: [-30, 30] }
        }));

        const d1 = L.armLen * 0.30;
        const d2 = L.armLen * 0.66;
        const d3 = L.armLen;
        const sw = def.wavePhase * 0.032 * S;

        const armPts = [
            [0, -0.004 * S, 0],
            [dx * d1 + px * sw * 0.5, -0.018 * S, dz * d1 + pz * sw * 0.5],
            [dx * d2 + px * sw, L.armCurlY * 0.28, dz * d2 + pz * sw],
            [dx * d3 + px * sw * 0.6, L.armCurlY, dz * d3 + pz * sw * 0.6]
        ];
        const armRadii = [L.rArmBase, L.rArmMid * 1.12, L.rArmMid * 0.78, L.rArmTip];

        const armRes = makeSkinnedTube(`seastar_${def.prefix}`, armPts, armRadii, matBody, {
            boneCount: 3, bonePrefix: def.prefix, parent: armPivot,
            tubularSeg: 12, radialSeg: 10, profile: 'round', aspect: L.armAspect, normalHint: [0, 1, 0]
        });

        for (let bIdx = 0; bIdx < armRes.bones.length; bIdx++) {
            registerJoint(armRes.bones[bIdx], {
                role: 'arm_flex', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
                limitsDeg: { x: [-28, 28], y: [-20, 20], z: [-28, 28] }
            });
        }

        const boneRadii = [L.rArmBase * 0.88, L.rArmMid * 0.92, L.rArmMid * 0.62];
        const ossicleScales = [1.18, 0.96, 0.72];
        for (let bIdx = 0; bIdx < armRes.bones.length; bIdx++) {
            const bone = armRes.bones[bIdx];
            const ry = boneRadii[bIdx] * L.armAspect;
            const osc = makeMesh(`seastar_ossicle_${i}_${bIdx}`, ossicleGeo, matOssicle);
            osc.scale.setScalar(ossicleScales[bIdx]);
            osc.position.set(dx * 0.04 * S, ry * 0.74, dz * 0.04 * S);
            bone.add(osc);
        }

        for (let tIdx = 0; tIdx < 2; tIdx++) {
            const bone = armRes.bones[tIdx];
            const ry = boneRadii[tIdx] * L.armAspect;
            const lat = boneRadii[tIdx] * 0.34;
            for (const sgn of [-1, 1]) {
                const tf = makeMesh(`seastar_tubefoot_${i}_${tIdx}_${sgn > 0 ? 'l' : 'r'}`, tubeFootGeo, matUnder);
                tf.position.set(dx * 0.05 * S + px * lat * sgn, -ry * 0.68, dz * 0.05 * S + pz * lat * sgn);
                bone.add(tf);
            }
        }

        if (L.hasMarginalSpines) {
            const midBone = armRes.bones[1];
            const latDist = L.rArmMid * 0.82;
            for (const sgn of [-1, 1]) {
                const sp = makeMesh(`seastar_spine_${i}_${sgn > 0 ? 'l' : 'r'}`, spineGeo, matOssicle);
                sp.position.set(dx * 0.03 * S + px * latDist * sgn, 0.004 * S, dz * 0.03 * S + pz * latDist * sgn);
                const outDir = new THREE.Vector3(px * sgn, 0.25, pz * sgn).normalize();
                sp.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), outDir);
                midBone.add(sp);
            }
        }

        const tipPos = armRes.tipLocalPos;
        const eyeSpot = makeMesh(`seastar_eyespot_${i}`, eyeSpotGeo, matGlow, false);
        eyeSpot.position.set(tipPos[0] * 0.92, tipPos[1] + L.rArmTip * L.armAspect * 0.65, tipPos[2] * 0.92);
        armRes.tipBone.add(eyeSpot);
    }

    if (L.hasCoralCrown) {
        const crownGeo = makeLatheProfile([
            [0, 0],
            [L.rOssicle * 0.88, 0],
            [L.rOssicle * 0.62, L.rOssicle * 1.65],
            [L.rOssicle * 0.36, L.rOssicle * 2.45],
            [0, L.rOssicle * 2.65]
        ], 8);
        for (let i = 0; i < 5; i++) {
            const a = (i * 72 + 36) * (Math.PI / 180);
            const rC = L.rDisc * 0.54;
            const cr = makeMesh(`seastar_crown_spike_${i}`, crownGeo, matOssicle);
            cr.position.set(Math.sin(a) * rC, L.discH * 0.34, Math.cos(a) * rC);
            const tiltDir = new THREE.Vector3(Math.sin(a) * 0.32, 1, Math.cos(a) * 0.32).normalize();
            cr.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tiltDir);
            bodyPivot.add(cr);
        }
        crownGeo.dispose();
    }

    if (L.hasBarnacles) {
        const barnGeo = makeLatheProfile([
            [0, 0],
            [0.034 * S, 0],
            [0.028 * S, 0.022 * S],
            [0.017 * S, 0.044 * S],
            [0.012 * S, 0.044 * S],
            [0.009 * S, 0.028 * S],
            [0, 0.026 * S]
        ], 9);
        const barnBaseAng = 108 * (Math.PI / 180);
        const barnOffsets = [
            { r: L.rDisc * 0.66, dAng: 0.0, sc: 1.05 },
            { r: L.rDisc * 0.56, dAng: 0.24, sc: 0.78 },
            { r: L.rDisc * 0.74, dAng: -0.18, sc: 0.66 }
        ];
        for (let b = 0; b < barnOffsets.length; b++) {
            const bo = barnOffsets[b];
            const ba = barnBaseAng + bo.dAng;
            const bm = makeMesh(`seastar_barnacle_${b}`, barnGeo, matBarnacle);
            bm.scale.setScalar(bo.sc);
            bm.position.set(Math.sin(ba) * bo.r, L.discH * 0.30, Math.cos(ba) * bo.r);
            const nDir = new THREE.Vector3(Math.sin(ba) * 0.28, 1, Math.cos(ba) * 0.28).normalize();
            bm.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), nDir);
            bodyPivot.add(bm);
        }
        barnGeo.dispose();

        const pearlGeo = makeLatheProfile([
            [0, -0.018 * S],
            [0.016 * S, -0.010 * S],
            [0.019 * S, 0],
            [0.016 * S, 0.010 * S],
            [0, 0.018 * S]
        ], 10);
        const pearlAng = barnBaseAng + 0.14;
        const pearl = makeMesh('seastar_tidepool_pearl', pearlGeo, matPearl);
        pearl.position.set(Math.sin(pearlAng) * L.rDisc * 0.72, L.discH * 0.31, Math.cos(pearlAng) * L.rDisc * 0.72);
        bodyPivot.add(pearl);
        pearlGeo.dispose();
    }

    ossicleGeo.dispose();
    spineGeo.dispose();
    tubeFootGeo.dispose();
    eyeSpotGeo.dispose();

    addSocket('head_top', bodyPivot, [0, L.discH * 0.58, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', bodyPivot, [0, -L.discH * 0.44, 0], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_seastar_body', type: 'box', parentNode: animGroup, layer: 'creature' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: { armSpan: Number(((L.armRootR + L.armLen) * 2).toFixed(4)) }
    });
}