// Asset: baseball | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Collector Pro Baseball with spherical figure-8 cowhide seams, 24 raised chevron stitches,
// optional walnut & brass 3-prong trophy display pedestal, and orbiting championship halo.

export const meta = {
    id: 'baseball',
    name: 'Collector Pro Baseball',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'sports_collectible'],
    sceneTags: ['baseball', 'sports', 'collectible', 'trophy', 'showcase', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_league', options: ['classic_league', 'golden_mvp', 'retro_vintage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ballRadius: { type: 'number', group: 'proportion', default: 0.34, min: 0.28, max: 0.40, step: 0.02 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic League Showcase',
            values: { colorway: 'classic_league', accentColor: '', ballRadius: 0.34, hasDisplayStand: true, hasOrbitRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Solo Game Ball',
            values: { colorway: 'retro_vintage', accentColor: '', ballRadius: 0.30, hasDisplayStand: false, hasOrbitRing: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand MVP Trophy',
            values: { colorway: 'golden_mvp', accentColor: '', ballRadius: 0.40, hasDisplayStand: true, hasOrbitRing: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Stadium Edition',
            values: { colorway: 'classic_league', accentColor: '#FF3B5C', ballRadius: 0.36, hasDisplayStand: true, hasOrbitRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Vintage Pedestal Clean',
            values: { colorway: 'retro_vintage', accentColor: '#D4A24C', ballRadius: 0.34, hasDisplayStand: true, hasOrbitRing: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['baseball_bat_trophy', 'leather_catcher_mitt', 'stadium_batting_helmet', 'home_plate_plaque'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_league', 'golden_mvp', 'retro_vintage'], 'classic_league');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ballRadius = clamp(options.ballRadius, 0.28, 0.40, 0.34);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, ballRadius, hasDisplayStand, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        classic_league: {
            leather: '#F4EDE2',
            welt: '#9E8C7A',
            stitch: '#C92A37',
            wood: '#6E4726',
            velvet: '#222834',
            brass: '#D4A24C',
            rubber: '#252A34',
            glow: '#FF9E2C',
            stampInk: '#1F3A68'
        },
        golden_mvp: {
            leather: '#E6C67A',
            welt: '#8B6B28',
            stitch: '#2B2420',
            wood: '#2B2420',
            velvet: '#3A1822',
            brass: '#F0C65A',
            rubber: '#1E2026',
            glow: '#FF9E2C',
            stampInk: '#2B1F12'
        },
        retro_vintage: {
            leather: '#E4D2B4',
            welt: '#7D6548',
            stitch: '#942832',
            wood: '#54351C',
            velvet: '#27362D',
            brass: '#B88944',
            rubber: '#2B2825',
            glow: '#FFAA3B',
            stampInk: '#4A2B1D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_league;
    const glowHex = resolveHex(accentColor, pal.glow);
    const stitchHex = resolveHex(accentColor, pal.stitch);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const rBall = ballRadius * S;
    const plinthBaseH = 0.13 * S;
    const plinthTierH = 0.065 * S;
    const footH = 0.024 * S;
    const cradleLift = 0.12 * S;
    const ballCenterY = hasDisplayStand
        ? (footH + plinthBaseH + plinthTierH + cradleLift + rBall * 0.86)
        : (0.042 * S + rBall * 0.94);

    const L = strictLayout({
        S,
        rBall,
        footH,
        plinthBaseW: 0.68 * S,
        plinthBaseH,
        plinthBaseD: 0.56 * S,
        plinthTierW: 0.52 * S,
        plinthTierH,
        plinthTierD: 0.44 * S,
        cradleLift,
        ballCenterY,
        rOrbit: rBall * 1.38
    });

    const matLeather = makeMat('mat_baseball_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.68, metalness: 0.02, microKind: 'leather', weathering: 'subtle'
    });
    const matWelt = makeMat('mat_baseball_seam_welt', 'secondary_trim', {
        color: pal.welt, roughness: 0.82, metalness: 0.02, microKind: 'leather'
    });
    const matStitch = makeMat('mat_baseball_stitch', 'cloth_accent', {
        color: stitchHex, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.60, metalness: 0.04, microKind: 'wood', hdrClearcoat: 0.35
    });
    const matVelvet = makeMat('mat_stand_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.90, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_stand_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_baseball_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_league;
        const g = rHex(applied.accentColor, p.glow);
        const st = rHex(applied.accentColor, p.stitch);
        if (matByName.mat_baseball_leather) matByName.mat_baseball_leather.color.set(p.leather);
        if (matByName.mat_baseball_seam_welt) matByName.mat_baseball_seam_welt.color.set(p.welt);
        if (matByName.mat_baseball_stitch) matByName.mat_baseball_stitch.color.set(st);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
        if (matByName.mat_stand_velvet) matByName.mat_stand_velvet.color.set(p.velvet);
        if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.brass);
        if (matByName.mat_stand_rubber) matByName.mat_stand_rubber.color.set(p.rubber);
        if (matByName.mat_baseball_glow) {
            matByName.mat_baseball_glow.color.set(g);
            setDayEmissive(matByName.mat_baseball_glow, g, 0.25);
            setNightEmissive(matByName.mat_baseball_glow, g, 1.45);
        }
    });

    const evalSeamUnit = (t) => {
        const a = 0.68;
        const b = 0.32;
        const c = 2 * Math.sqrt(a * b);
        const x0 = a * Math.cos(t) + b * Math.cos(3 * t);
        const y0 = a * Math.sin(t) - b * Math.sin(3 * t);
        const z0 = c * Math.sin(2 * t);
        const invSqrt2 = Math.SQRT1_2;
        return new THREE.Vector3((x0 + y0) * invSqrt2, (-x0 + y0) * invSqrt2, z0).normalize();
    };

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.ballCenterY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const ballGeo = new THREE.SphereGeometry(L.rBall, lodSeg(28, 18), lodSeg(20, 14));
    const ballCore = markNamedPart(makeMesh('baseball_leather_core', ballGeo, matLeather));
    corePivot.add(ballCore);
    ballGeo.dispose();

    const seamSamples = lodSeg(64, 40);
    const seamPts = [];
    for (let i = 0; i < seamSamples; i++) {
        const t = (i / seamSamples) * Math.PI * 2;
        const u = evalSeamUnit(t);
        seamPts.push([u.x * (L.rBall * 1.002), u.y * (L.rBall * 1.002), u.z * (L.rBall * 1.002)]);
    }
    const weltGeo = makeTaperedTube(seamPts, L.rBall * 0.018, seamSamples, 6, { closed: true });
    const weltMesh = markNamedPart(makeMesh('baseball_seam_welt', weltGeo, matWelt));
    corePivot.add(weltMesh);
    weltGeo.dispose();

    const stitchCount = 24;
    const stitchHalfW = 0.072;
    const stitchBackS = 0.048;
    const stitchFwdS = 0.036;
    const stitchEmbedR = L.rBall - 0.012 * S;
    const stitchApexR = L.rBall + L.rBall * 0.028;
    const stitchRad = L.rBall * 0.0155;

    for (let i = 0; i < stitchCount; i++) {
        const t = (i / stitchCount) * Math.PI * 2;
        const dt = 0.008;
        const nVec = evalSeamUnit(t);
        const tVec = evalSeamUnit(t + dt).sub(evalSeamUnit(t - dt)).normalize();
        const bVec = new THREE.Vector3().crossVectors(nVec, tVec).normalize();

        const pLeft = nVec.clone().addScaledVector(bVec, -stitchHalfW).addScaledVector(tVec, -stitchBackS).normalize().multiplyScalar(stitchEmbedR);
        const pMid = nVec.clone().addScaledVector(tVec, stitchFwdS).normalize().multiplyScalar(stitchApexR);
        const pRight = nVec.clone().addScaledVector(bVec, stitchHalfW).addScaledVector(tVec, -stitchBackS).normalize().multiplyScalar(stitchEmbedR);

        const stGeo = makeTaperedTube(
            [
                [pLeft.x, pLeft.y, pLeft.z],
                [pMid.x, pMid.y, pMid.z],
                [pRight.x, pRight.y, pRight.z]
            ],
            [stitchRad * 0.85, stitchRad, stitchRad * 0.85],
            4,
            5
        );
        const stMesh = makeMesh(`baseball_stitch_${String(i).padStart(2, '0')}`, stGeo, matStitch);
        corePivot.add(stMesh);
        stGeo.dispose();
    }

    const matStamp = makeCanvasDecal('mat_baseball_stamp_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.stampInk;
        ctx2d.fillStyle = pal.stampInk;
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.39, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = 3;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('OFFICIAL', w * 0.5, h * 0.33, w * 0.60);
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('PRO 108', w * 0.5, h * 0.52, w * 0.62);
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('GENUINE COWHIDE', w * 0.5, h * 0.69, w * 0.58);
    }, { size: 512, clipCircle: true, roughness: 0.72, metalness: 0.02 });

    mountSurfaceDecal('baseball_league_stamp', ballCore, matStamp, [L.rBall * 0.58, L.rBall * 0.58], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: corePivot
    });

    if (hasDisplayStand) {
        const plinthBaseY = L.footH + L.plinthBaseH * 0.5;
        const plinthBase = markNamedPart(makeMesh(
            'stand_plinth_base',
            makeRoundedBox(L.plinthBaseW, L.plinthBaseH, L.plinthBaseD, 0.028 * S, 3, roleProfile.smoothness),
            matWood
        ));
        plinthBase.position.set(0, plinthBaseY, 0);
        animGroup.add(plinthBase);

        const plinthTierY = L.footH + L.plinthBaseH + L.plinthTierH * 0.5 - 0.008 * S;
        const plinthTier = markNamedPart(makeMesh(
            'stand_plinth_tier',
            makeRoundedBox(L.plinthTierW, L.plinthTierH, L.plinthTierD, 0.022 * S, 3, roleProfile.smoothness),
            matWood
        ));
        plinthTier.position.set(0, plinthTierY, 0);
        animGroup.add(plinthTier);

        const footGeo = makeRoundedBox(0.095 * S, L.footH + 0.010 * S, 0.095 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
                foot.position.set(sx * (L.plinthBaseW * 0.39), (L.footH + 0.010 * S) * 0.5, sz * (L.plinthBaseD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const tierTopY = plinthTierY + L.plinthTierH * 0.5;
        const velvetGeo = new THREE.CylinderGeometry(0.175 * S, 0.185 * S, 0.024 * S, lodSeg(24, 14));
        const velvetPad = markNamedPart(makeMesh('stand_velvet_pad', velvetGeo, matVelvet));
        velvetPad.position.set(0, tierTopY + 0.006 * S, 0);
        animGroup.add(velvetPad);
        velvetGeo.dispose();

        const collarGeo = new THREE.TorusGeometry(0.186 * S, 0.016 * S, 8, lodSeg(24, 16));
        const brassCollar = markNamedPart(makeMesh('stand_brass_collar', collarGeo, matBrass));
        brassCollar.rotation.x = Math.PI * 0.5;
        brassCollar.position.set(0, tierTopY + 0.008 * S, 0);
        animGroup.add(brassCollar);
        collarGeo.dispose();

        const prongAnglesDeg = [55, 180, 305];
        const prongPadGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
        for (let idx = 0; idx < prongAnglesDeg.length; idx++) {
            const ang = (prongAnglesDeg[idx] * Math.PI) / 180;
            const sinA = Math.sin(ang);
            const cosA = Math.cos(ang);
            const rRoot = 0.165 * S;
            const rMid = L.rBall * 0.72;
            const rTip = L.rBall * 0.62;
            const tipY = L.ballCenterY - L.rBall * 0.74;

            const prongPts = [
                [sinA * rRoot, tierTopY - 0.010 * S, cosA * rRoot],
                [sinA * (rRoot * 1.12), tierTopY + L.cradleLift * 0.52, cosA * (rRoot * 1.12)],
                [sinA * rMid, tipY - 0.018 * S, cosA * rMid],
                [sinA * rTip, tipY + 0.012 * S, cosA * rTip]
            ];
            const prongGeo = makeTaperedTube(prongPts, [0.020 * S, 0.017 * S, 0.015 * S, 0.013 * S], 12, 8);
            const prongMesh = markNamedPart(makeMesh(`stand_cradle_prong_${idx}`, prongGeo, matBrass));
            animGroup.add(prongMesh);
            prongGeo.dispose();

            const tipPad = makeMesh(`stand_cradle_pad_${idx}`, prongPadGeo, matVelvet);
            tipPad.position.set(sinA * (rTip * 0.96), tipY + 0.010 * S, cosA * (rTip * 0.96));
            tipPad.scale.set(1.1, 0.65, 1.1);
            animGroup.add(tipPad);
        }
        prongPadGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'stand_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, roleProfile.smoothness),
            matBrass
        ));
        mountOnBounds(plaqueHousing, plinthBase, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_stand_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#171C24';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.brass;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F6E8C8';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.fillText('COLLECTOR SERIES', w * 0.5, h * 0.42, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText('OFFICIAL PRO EDITION · NO. 001', w * 0.5, h * 0.74, w - 64);
        }, {
            width: 512, height: 144,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
            nightUseAccent: true
        });
        mountSurfaceDecal('stand_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.068 * S], {
            face: '+z',
            surfaceOffset: 0.0045 * S,
            parent: animGroup
        });

        const rearPlate = markNamedPart(makeMesh(
            'stand_rear_plate',
            makeRecessedPanel(0.28 * S, 0.072 * S, 0.028 * S, 0.016 * S, 0.012 * S, 0.005 * S),
            matBrass
        ));
        rearPlate.rotation.y = Math.PI;
        rearPlate.position.set(0, plinthBaseY, -(L.plinthBaseD * 0.5 + 0.004 * S));
        animGroup.add(rearPlate);

        const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
        for (const sx of [-1, 1]) {
            const rivet = makeMesh(`stand_rear_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matRubber);
            rivet.position.set(sx * 0.115 * S, plinthBaseY, -(L.plinthBaseD * 0.5 + 0.016 * S));
            animGroup.add(rivet);
        }
        rivetGeo.dispose();

        addAutoCollider(plinthBase, { name: 'col_stand_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    } else {
        const soloRingGeo = new THREE.TorusGeometry(L.rBall * 0.48, 0.026 * S, 10, lodSeg(24, 16));
        const soloRing = markNamedPart(makeMesh('solo_base_ring', soloRingGeo, matRubber));
        soloRing.rotation.x = Math.PI * 0.5;
        soloRing.position.set(0, 0.026 * S, 0);
        animGroup.add(soloRing);
        soloRingGeo.dispose();

        const pipGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) / 2 + Math.PI / 4;
            const pip = makeMesh(`solo_ring_stud_${i}`, pipGeo, matBrass);
            pip.position.set(Math.cos(ang) * L.rBall * 0.48, 0.036 * S, Math.sin(ang) * L.rBall * 0.48);
            animGroup.add(pip);
        }
        pipGeo.dispose();
    }

    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.ballCenterY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const haloGeo = new THREE.TorusGeometry(L.rOrbit, 0.014 * S, 8, lodSeg(32, 20));
        const haloMesh = markNamedPart(makeMesh('orbit_halo_ring', haloGeo, matBrass));
        haloMesh.rotation.set(0.52, 0, 0.24);
        ringPivot.add(haloMesh);
        haloGeo.dispose();

        const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
        const haloEuler = new THREE.Euler(0.52, 0, 0.24, 'XYZ');
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) / 2;
            const pos = new THREE.Vector3(Math.cos(ang) * L.rOrbit, Math.sin(ang) * L.rOrbit, 0).applyEuler(haloEuler);
            const pip = makeMesh(`orbit_accent_pip_${i}`, pipGeo, matGlow, false);
            pip.position.copy(pos);
            ringPivot.add(pip);
        }
        pipGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.ballCenterY + L.rBall + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('grip', corePivot, [0, 0, 0], [0, 0, 0], { provides: 'prop_small' });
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