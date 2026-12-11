// Asset: stitched_baseball | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculpted horsehide baseball with parametric figure-8 seam channel, 3D double-V waxed stitching, league stamps & optional brass/walnut collector stand.

export const meta = {
    id: 'stitched_baseball',
    name: 'Stitched Baseball',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'sports_collectible'],
    sceneTags: ['baseball', 'sports', 'ball', 'stitched', 'leather', 'collectible', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_league', options: ['classic_league', 'vintage_cream', 'night_series'] },
        stitchDensity: { type: 'number', group: 'proportion', default: 48, min: 32, max: 64, step: 8 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        hasSignatureStamp: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic League Hero', values: { colorway: 'classic_league', stitchDensity: 48, hasDisplayStand: true, hasSignatureStamp: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Game Ball Only', values: { colorway: 'classic_league', stitchDensity: 32, hasDisplayStand: false, hasSignatureStamp: true, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Vintage Museum Edition', values: { colorway: 'vintage_cream', stitchDensity: 64, hasDisplayStand: true, hasSignatureStamp: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Series Display', values: { colorway: 'night_series', stitchDensity: 48, hasDisplayStand: true, hasSignatureStamp: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unstamped Practice Ball', values: { colorway: 'vintage_cream', stitchDensity: 40, hasDisplayStand: false, hasSignatureStamp: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['wooden_baseball_bat', 'leather_catcher_mitt', 'vintage_batting_helmet', 'championship_trophy_cup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, mountOnBounds,
        makeSmoothBlob, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_league', 'vintage_cream', 'night_series'], 'classic_league');
    const stitchDensity = clampInt(options.stitchDensity, 32, 64, 48);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const hasSignatureStamp = options.hasSignatureStamp !== undefined ? Boolean(options.hasSignatureStamp) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, stitchDensity, hasDisplayStand, hasSignatureStamp, nightMode, scale: S });

    const PALETTES = {
        classic_league: {
            leather: '#F4EFE6',
            seamShadow: '#C8B9A6',
            stitch: '#C82832',
            wood: '#6E4726',
            metal: '#D4A24C',
            rubber: '#282D36',
            velvet: '#2A3F66',
            glow: '#FF9E2C',
            stampInk: '#1D2B44'
        },
        vintage_cream: {
            leather: '#E6D8BC',
            seamShadow: '#B59E7C',
            stitch: '#8E2428',
            wood: '#4D2F1C',
            metal: '#B58442',
            rubber: '#2B2522',
            velvet: '#5C2229',
            glow: '#FF9E2C',
            stampInk: '#3A281E'
        },
        night_series: {
            leather: '#2C323E',
            seamShadow: '#1A1E26',
            stitch: '#E03B4B',
            wood: '#222732',
            metal: '#B8C4D0',
            rubber: '#171A21',
            velvet: '#1C2C42',
            glow: '#00E5FF',
            stampInk: '#DCE6F2'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_league;

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const rBall = 0.36 * S;
    const plinthH = 0.14 * S;
    const cradleLift = 0.18 * S;
    const ballCenterY = hasDisplayStand ? (plinthH + cradleLift + rBall * 0.82) : rBall;

    const L = strictLayout({
        S,
        rBall,
        plinthH,
        rPlinthBot: 0.34 * S,
        rPlinthTop: 0.27 * S,
        cradleLift,
        ballCenterY,
        rSeamTube: 0.0085 * S,
        rLipTube: 0.0062 * S,
        rStitchTube: 0.0068 * S,
        stitchHalfSpan: 0.024 * S,
        stitchStepFwd: 0.015 * S,
        stitchArchH: 0.0095 * S,
        stitchDensity,
        hasDisplayStand,
        hasSignatureStamp
    });

    const matLeather = makeMat('mat_ball_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.54, metalness: 0.02,
        microKind: 'leather', aoAxis: 'uniform', aoBottom: 0.88, aoTop: 1.0
    });
    const matSeam = makeMat('mat_ball_seam_channel', 'secondary_trim', {
        color: pal.seamShadow, roughness: 0.78, metalness: 0.02,
        microKind: 'leather', aoAxis: 'uniform'
    });
    const matStitch = makeMat('mat_ball_stitch', 'cloth_accent', {
        color: pal.stitch, roughness: 0.62, metalness: 0.02,
        microKind: 'cloth', aoAxis: 'uniform'
    });
    const matWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03,
        microKind: 'wood'
    });
    const matMetal = makeMat('mat_stand_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microKind: 'rubber'
    });
    const matVelvet = makeMat('mat_stand_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.84, metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_stand_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.08,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_league;
        if (matByName.mat_ball_leather) matByName.mat_ball_leather.color.set(p.leather);
        if (matByName.mat_ball_seam_channel) matByName.mat_ball_seam_channel.color.set(p.seamShadow);
        if (matByName.mat_ball_stitch) matByName.mat_ball_stitch.color.set(p.stitch);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
        if (matByName.mat_stand_metal) matByName.mat_stand_metal.color.set(p.metal);
        if (matByName.mat_stand_rubber) matByName.mat_stand_rubber.color.set(p.rubber);
        if (matByName.mat_stand_velvet) matByName.mat_stand_velvet.color.set(p.velvet);
        if (matByName.mat_stand_glow) {
            matByName.mat_stand_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_stand_glow, p.glow, 0.25);
            setNightEmissive(matByName.mat_stand_glow, p.glow, 1.55);
        }
    });

    // Parametric spherical figure-8 baseball seam curve: a + b = 1 guarantees x^2 + y^2 + z^2 = 1 identically
    const seamA = 0.32;
    const seamB = 1.0 - seamA;
    const seamZCoef = 2.0 * Math.sqrt(seamA * seamB);
    const evalSeamUnit = (t) => {
        const x = seamB * Math.cos(t) + seamA * Math.cos(3 * t);
        const y = seamB * Math.sin(t) - seamA * Math.sin(3 * t);
        const z = seamZCoef * Math.sin(2 * t);
        return [x, y, z];
    };
    const evalSeamFrame = (t) => {
        const eps = 0.002;
        const p = evalSeamUnit(t);
        const pNext = evalSeamUnit(t + eps);
        const pPrev = evalSeamUnit(t - eps);
        const n = new THREE.Vector3(p[0], p[1], p[2]).normalize();
        const tan = new THREE.Vector3(pNext[0] - pPrev[0], pNext[1] - pPrev[1], pNext[2] - pPrev[2]).normalize();
        const bi = new THREE.Vector3().crossVectors(n, tan).normalize();
        return { n, tan, bi };
    };

    // Build uniform arc-length lookup table along [0, 2*PI] so stitches space evenly
    const lutSamples = 360;
    const lutT = [];
    const lutArc = [0];
    let prevPt = evalSeamUnit(0);
    lutT.push(0);
    for (let i = 1; i <= lutSamples; i++) {
        const t = (i / lutSamples) * Math.PI * 2;
        const pt = evalSeamUnit(t);
        const dx = pt[0] - prevPt[0];
        const dy = pt[1] - prevPt[1];
        const dz = pt[2] - prevPt[2];
        lutArc.push(lutArc[i - 1] + Math.hypot(dx, dy, dz));
        lutT.push(t);
        prevPt = pt;
    }
    const totalArc = lutArc[lutSamples];
    const sampleTByArcFrac = (frac) => {
        const target = ((frac % 1) + 1) % 1 * totalArc;
        let lo = 0;
        let hi = lutSamples;
        while (lo < hi - 1) {
            const mid = (lo + hi) >> 1;
            if (lutArc[mid] <= target) lo = mid;
            else hi = mid;
        }
        const span = Math.max(1e-6, lutArc[hi] - lutArc[lo]);
        const u = (target - lutArc[lo]) / span;
        return lutT[lo] + (lutT[hi] - lutT[lo]) * u;
    };

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.ballCenterY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    // Primary sculpted horsehide leather shell
    const ballGeo = makeSmoothBlob(L.rBall, { wSeg: 32, hSeg: 24, amp: 0.0022, freq: 3.0, seed: 17 });
    const ballMesh = markNamedPart(makeMesh('baseball_cover_core', ballGeo, matLeather));
    corePivot.add(ballMesh);

    // Continuous recessed seam channel + twin rolled leather lip ridges
    const seamPts = [];
    const lipAPts = [];
    const lipBPts = [];
    const seamSamples = 96;
    const lipOffset = 0.0115 * S;
    for (let i = 0; i < seamSamples; i++) {
        const t = sampleTByArcFrac(i / seamSamples);
        const { n, bi } = evalSeamFrame(t);
        const rChannel = L.rBall * 0.996;
        seamPts.push([n.x * rChannel, n.y * rChannel, n.z * rChannel]);
        const rLip = L.rBall * 0.999;
        const pA = n.clone().multiplyScalar(rLip).addScaledVector(bi, lipOffset).normalize().multiplyScalar(L.rBall + 0.0022 * S);
        const pB = n.clone().multiplyScalar(rLip).addScaledVector(bi, -lipOffset).normalize().multiplyScalar(L.rBall + 0.0022 * S);
        lipAPts.push([pA.x, pA.y, pA.z]);
        lipBPts.push([pB.x, pB.y, pB.z]);
    }

    const seamChannel = markNamedPart(makeMesh(
        'baseball_seam_channel',
        makeTaperedTube(seamPts, L.rSeamTube, { tubularSeg: 96, radialSeg: 6, closed: true }),
        matSeam
    ));
    const seamLipA = makeMesh(
        'baseball_seam_lip_a',
        makeTaperedTube(lipAPts, L.rLipTube, { tubularSeg: 96, radialSeg: 5, closed: true }),
        matLeather
    );
    const seamLipB = makeMesh(
        'baseball_seam_lip_b',
        makeTaperedTube(lipBPts, L.rLipTube, { tubularSeg: 96, radialSeg: 5, closed: true }),
        matLeather
    );
    corePivot.add(seamChannel, seamLipA, seamLipB);

    // Sculpted 3D double-V waxed-linen stitches evenly distributed along the figure-8 seam
    const stitchGroup = makeGroup('baseball_stitches_group');
    corePivot.add(stitchGroup);
    for (let i = 0; i < L.stitchDensity; i++) {
        const t = sampleTByArcFrac(i / L.stitchDensity);
        const { n, tan, bi } = evalSeamFrame(t);
        const baseR = L.rBall;
        const embedR = baseR - 0.0045 * S;
        const archR = baseR + L.stitchArchH;
        const apexR = baseR + L.stitchArchH * 0.72;

        const leftHole = n.clone().multiplyScalar(baseR)
            .addScaledVector(bi, -L.stitchHalfSpan)
            .addScaledVector(tan, -L.stitchStepFwd)
            .normalize().multiplyScalar(embedR);
        const leftMid = n.clone().multiplyScalar(baseR)
            .addScaledVector(bi, -L.stitchHalfSpan * 0.48)
            .addScaledVector(tan, 0)
            .normalize().multiplyScalar(archR);
        const apex = n.clone().multiplyScalar(baseR)
            .addScaledVector(tan, L.stitchStepFwd * 0.92)
            .normalize().multiplyScalar(apexR);
        const rightMid = n.clone().multiplyScalar(baseR)
            .addScaledVector(bi, L.stitchHalfSpan * 0.48)
            .addScaledVector(tan, 0)
            .normalize().multiplyScalar(archR);
        const rightHole = n.clone().multiplyScalar(baseR)
            .addScaledVector(bi, L.stitchHalfSpan)
            .addScaledVector(tan, -L.stitchStepFwd)
            .normalize().multiplyScalar(embedR);

        const stitchGeo = makeTaperedTube(
            [
                [leftHole.x, leftHole.y, leftHole.z],
                [leftMid.x, leftMid.y, leftMid.z],
                [apex.x, apex.y, apex.z],
                [rightMid.x, rightMid.y, rightMid.z],
                [rightHole.x, rightHole.y, rightHole.z]
            ],
            [L.rStitchTube * 0.72, L.rStitchTube, L.rStitchTube * 0.92, L.rStitchTube, L.rStitchTube * 0.72],
            { tubularSeg: 8, radialSeg: 5, capEnds: true }
        );
        const idxStr = String(i).padStart(2, '0');
        const stitchMesh = makeMesh(`baseball_stitch_${idxStr}`, stitchGeo, matStitch);
        stitchGroup.add(stitchMesh);
    }

    // Official League & Authenticity Stamp Decals (Front +Z and Back -Z leather saddles)
    if (L.hasSignatureStamp) {
        const ink = pal.stampInk;
        const matFrontStamp = makeCanvasDecal('mat_baseball_stamp_front', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            const cx = w * 0.5;
            const cy = h * 0.5;
            ctx2d.strokeStyle = ink;
            ctx2d.fillStyle = ink;
            ctx2d.lineWidth = 8;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.lineWidth = 3;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * 0.38, 0, Math.PI * 2);
            ctx2d.stroke();

            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.fillText('OFFICIAL', cx, cy - 84, w * 0.62);
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('PRO LEAGUE', cx, cy - 38, w * 0.66);

            // Stylized commissioner signature flourish
            ctx2d.lineWidth = 7;
            ctx2d.beginPath();
            ctx2d.moveTo(cx - 110, cy + 28);
            ctx2d.bezierCurveTo(cx - 60, cy - 12, cx - 10, cy + 56, cx + 36, cy + 12);
            ctx2d.bezierCurveTo(cx + 68, cy - 16, cx + 92, cy + 40, cx + 118, cy + 16);
            ctx2d.stroke();

            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText('NO. 108 STITCH', cx, cy + 88, w * 0.58);
        }, { width: 512, height: 512, clipCircle: true, transparent: true, roughness: 0.64 });

        mountSurfaceDecal('baseball_stamp_front', ballMesh, matFrontStamp, [0.23 * S, 0.23 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: corePivot
        });

        const matBackStamp = makeCanvasDecal('mat_baseball_stamp_back', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            const cx = w * 0.5;
            const cy = h * 0.5;
            ctx2d.strokeStyle = ink;
            ctx2d.fillStyle = ink;
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
            ctx2d.stroke();

            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.font = 'bold 32px sans-serif';
            ctx2d.fillText('CUSHIONED', cx, cy - 64, w * 0.60);
            ctx2d.font = 'bold 36px sans-serif';
            ctx2d.fillText('CORK CORE', cx, cy - 16, w * 0.62);
            ctx2d.fillRect(cx - 88, cy + 24, 176, 5);
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.fillText('9 IN • 5 OZ', cx, cy + 68, w * 0.56);
        }, { width: 512, height: 512, clipCircle: true, transparent: true, roughness: 0.64 });

        mountSurfaceDecal('baseball_stamp_back', ballMesh, matBackStamp, [0.20 * S, 0.20 * S], {
            face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: corePivot
        });
    }

    // Optional Sculpted Walnut & Brass Collector Display Stand
    if (L.hasDisplayStand) {
        const standGroup = makeGroup('baseball_display_stand');
        animGroup.add(standGroup);

        // Stepped turned walnut plinth (closed watertight lathe profile)
        const plinthProfile = [
            [0, 0.016 * S],
            [L.rPlinthBot * 0.96, 0.016 * S],
            [L.rPlinthBot, 0.032 * S],
            [L.rPlinthBot, 0.072 * S],
            [L.rPlinthBot * 0.90, 0.095 * S],
            [L.rPlinthTop * 1.03, 0.112 * S],
            [L.rPlinthTop, L.plinthH],
            [0, L.plinthH]
        ];
        const plinthMesh = markNamedPart(makeMesh('stand_walnut_plinth', makeLatheProfile(plinthProfile, 28), matWood));
        standGroup.add(plinthMesh);

        // 4 matte rubber leveling feet beneath plinth
        const footGeo = makeRoundedBox(0.085 * S, 0.024 * S, 0.085 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
                foot.position.set(sx * L.rPlinthBot * 0.56, 0.012 * S, sz * L.rPlinthBot * 0.56);
                standGroup.add(foot);
            }
        }
        footGeo.dispose();

        // Recessed velvet top cushion pad
        const velvetProfile = [
            [0, L.plinthH - 0.004 * S],
            [L.rPlinthTop * 0.84, L.plinthH - 0.004 * S],
            [L.rPlinthTop * 0.82, L.plinthH + 0.012 * S],
            [L.rPlinthTop * 0.65, L.plinthH + 0.014 * S],
            [0, L.plinthH + 0.010 * S]
        ];
        const velvetPad = makeMesh('stand_velvet_pad', makeLatheProfile(velvetProfile, 24), matVelvet);
        standGroup.add(velvetPad);

        // Localized emissive trim ring around upper plinth bevel (<= 5% surface area)
        const glowRingGeo = new THREE.TorusGeometry(L.rPlinthTop * 0.94, 0.0075 * S, 8, 32);
        const glowRing = makeMesh('stand_accent_ring', glowRingGeo, matGlow, false);
        glowRing.rotation.x = Math.PI * 0.5;
        glowRing.position.set(0, L.plinthH - 0.012 * S, 0);
        standGroup.add(glowRing);
        glowRingGeo.dispose();

        // Turned brass central cradle hub collar
        const hubProfile = [
            [0, L.plinthH],
            [0.092 * S, L.plinthH],
            [0.086 * S, L.plinthH + 0.036 * S],
            [0.064 * S, L.plinthH + 0.072 * S],
            [0.074 * S, L.plinthH + 0.096 * S],
            [0, L.plinthH + 0.104 * S]
        ];
        const hubMesh = markNamedPart(makeMesh('stand_brass_hub', makeLatheProfile(hubProfile, 20), matMetal));
        standGroup.add(hubMesh);

        // 3 Curved Brass Cradle Prongs with Rubber Cushion Pads (staggered away from +Z front plaque)
        const prongAnglesDeg = [58, 180, 302];
        const padGeo = makeRoundedBox(0.036 * S, 0.024 * S, 0.036 * S, 0.008 * S, 2, 2.4);
        const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
        for (let idx = 0; idx < prongAnglesDeg.length; idx++) {
            const ang = (prongAnglesDeg[idx] * Math.PI) / 180;
            const sx = Math.sin(ang);
            const sz = Math.cos(ang);

            const p0 = [sx * 0.055 * S, L.plinthH + 0.045 * S, sz * 0.055 * S];
            const p1 = [sx * 0.17 * S, L.plinthH + 0.11 * S, sz * 0.17 * S];
            const p2 = [sx * (L.rBall * 0.80), L.ballCenterY - L.rBall * 0.72, sz * (L.rBall * 0.80)];
            const p3 = [sx * (L.rBall * 0.92), L.ballCenterY - L.rBall * 0.44, sz * (L.rBall * 0.92)];

            const prong = markNamedPart(makeMesh(
                `stand_cradle_prong_${idx + 1}`,
                makeTaperedTube([p0, p1, p2, p3], [0.020 * S, 0.016 * S, 0.013 * S, 0.011 * S], { tubularSeg: 14, radialSeg: 8, capEnds: true }),
                matMetal
            ));
            standGroup.add(prong);

            const pad = makeMesh(`stand_cradle_pad_${idx + 1}`, padGeo, matRubber);
            pad.position.set(sx * (L.rBall * 0.90), L.ballCenterY - L.rBall * 0.45, sz * (L.rBall * 0.90));
            pad.lookAt(0, L.ballCenterY, 0);
            standGroup.add(pad);

            const rivet = makeMesh(`stand_hub_rivet_${idx + 1}`, rivetGeo, matMetal);
            rivet.position.set(sx * 0.084 * S, L.plinthH + 0.024 * S, sz * 0.084 * S);
            standGroup.add(rivet);
        }
        padGeo.dispose();
        rivetGeo.dispose();

        // Front Collector Spec Plaque mounted flush on plinth front face
        const plaqueBezel = markNamedPart(makeMesh(
            'stand_plaque_bezel',
            makeRoundedBox(0.24 * S, 0.072 * S, 0.032 * S, 0.009 * S, 2, roleProfile.smoothness),
            matMetal
        ));
        mountOnBounds(plaqueBezel, plinthMesh, '+z', 0.012 * S, [0, -0.012 * S, 0], standGroup);

        const matPlaqueFace = makeCanvasDecal('mat_stand_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#151922';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.metal;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.fillText('OFFICIAL BASEBALL', w * 0.5, h * 0.38, w - 56);
            ctx2d.fillStyle = pal.glow;
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText('HAND-STITCHED HORSEHIDE', w * 0.5, h * 0.72, w - 64);
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
            nightEmissive: pal.glow, nightEmissiveIntensity: 1.20
        });
        mountSurfaceDecal('stand_plaque_face', plaqueBezel, matPlaqueFace, [0.205 * S, 0.052 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: standGroup
        });

        addAutoCollider(standGroup, { name: 'col_baseball_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    addSocket('label_anchor', animGroup, [0, L.ballCenterY + L.rBall + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('pickup_center', corePivot, [0, 0, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(corePivot, { name: 'col_baseball_sphere', type: 'sphere', parentNode: corePivot, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}